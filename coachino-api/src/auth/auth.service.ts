import {
  BadRequestException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService, JwtSignOptions } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as crypto from 'crypto';
import { MoreThan, Repository } from 'typeorm';
import { OtpCode } from './entities/otp-code.entity';
import { RefreshToken } from './entities/refresh-token.entity';
import { UsersService } from '../users/users.service';
import { SendOtpDto } from './dto/send-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { AUTH_MESSAGES } from '../common/messages/auth.messages';
import { USER_MESSAGES } from '../common/messages/users.messages';
import { User } from '../users/entities/user.entity';
import { JwtPayload } from './strategies/jwt.strategy';

export interface RequestMeta {
  userAgent?: string;
  ipAddress?: string;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly OTP_TTL_MS = 30 * 60 * 1000; // 30 minutes
  private readonly MAX_OTP_ATTEMPTS = 5;

  constructor(
    @InjectRepository(OtpCode)
    private readonly otpRepo: Repository<OtpCode>,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepo: Repository<RefreshToken>,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  // ===========================================================================
  // 1. OTP Generation & Reuse Logic (3-Minute Window)
  // ===========================================================================

  async sendOtp(dto: SendOtpDto) {
    const phone = dto.phone.trim();
    const now = new Date();

    // Check if existing user is blocked before sending SMS
    const existingUser = await this.usersService.findByPhone(phone);
    if (existingUser && !existingUser.isActive) {
      throw new UnauthorizedException(USER_MESSAGES.ACCOUNT_IS_BLOCKED);
    }

    // Reuse active non-expired OTP if requested within the 3-minute window
    let otpRecord = await this.otpRepo.findOne({
      where: {
        phone,
        isUsed: false,
        expiresAt: MoreThan(now),
      },
      order: { createdAt: 'DESC' },
    });

    if (!otpRecord || otpRecord.attempts >= this.MAX_OTP_ATTEMPTS) {
      if (otpRecord) {
        otpRecord.isUsed = true;
        await this.otpRepo.save(otpRecord);
      }

      const code = this.generateOtpCode();
      const expiresAt = new Date(now.getTime() + this.OTP_TTL_MS);

      otpRecord = this.otpRepo.create({
        phone,
        code,
        expiresAt,
      });
      otpRecord = await this.otpRepo.save(otpRecord);
    }

    const remainingSeconds = Math.max(
      1,
      Math.ceil((otpRecord.expiresAt.getTime() - now.getTime()) / 1000),
    );

    // TODO: Integrate SMS provider (e.g., Kavenegar / Ghasedak) in production
    if (this.configService.get<string>('app.nodeEnv') !== 'production') {
      this.logger.warn(`[DEV OTP] Phone: ${phone} | Code: ${otpRecord.code}`);
    }

    return {
      message: AUTH_MESSAGES.OTP_SENT,
      expiresInSeconds: remainingSeconds,
    };
  }

  // ===========================================================================
  // 2. OTP Verification & Login
  // ===========================================================================

  async verifyOtp(dto: VerifyOtpDto, meta?: RequestMeta) {
    const phone = dto.phone.trim();
    const now = new Date();

    const otpRecord = await this.otpRepo.findOne({
      where: {
        phone,
        isUsed: false,
        expiresAt: MoreThan(now),
      },
      order: { createdAt: 'DESC' },
    });

    if (!otpRecord) {
      throw new BadRequestException(AUTH_MESSAGES.OTP_INVALID_OR_EXPIRED);
    }

    if (otpRecord.attempts >= this.MAX_OTP_ATTEMPTS) {
      otpRecord.isUsed = true;
      await this.otpRepo.save(otpRecord);
      throw new BadRequestException(AUTH_MESSAGES.OTP_MAX_ATTEMPTS);
    }

    if (otpRecord.code !== dto.code.trim()) {
      otpRecord.attempts += 1;
      await this.otpRepo.save(otpRecord);
      throw new BadRequestException(AUTH_MESSAGES.OTP_INVALID_OR_EXPIRED);
    }

    // Mark OTP as consumed
    otpRecord.isUsed = true;
    await this.otpRepo.save(otpRecord);

    // Find or register user
    const user = await this.usersService.findOrCreateByPhone(phone);
    if (!user.isActive) {
      throw new UnauthorizedException(USER_MESSAGES.ACCOUNT_IS_BLOCKED);
    }

    const tokens = await this.issueTokenPair(user, meta);

    return {
      message: AUTH_MESSAGES.LOGIN_SUCCESS,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      user,
    };
  }

  // ===========================================================================
  // 3. Refresh Token Rotation & Logout
  // ===========================================================================

  async refreshTokens(rawRefreshToken: string | undefined, meta?: RequestMeta) {
    if (!rawRefreshToken) {
      throw new UnauthorizedException(AUTH_MESSAGES.REFRESH_TOKEN_MISSING);
    }

    let payload: JwtPayload;
    try {
      payload = await this.jwtService.verifyAsync<JwtPayload>(rawRefreshToken, {
        secret: this.configService.getOrThrow<string>('jwt.refreshSecret'),
      });
    } catch {
      throw new UnauthorizedException(AUTH_MESSAGES.REFRESH_TOKEN_INVALID);
    }

    const tokenHash = this.hashToken(rawRefreshToken);
    const storedToken = await this.refreshTokenRepo.findOne({
      where: { tokenHash, userId: payload.sub },
    });

    if (
      !storedToken ||
      storedToken.isRevoked ||
      storedToken.expiresAt <= new Date()
    ) {
      throw new UnauthorizedException(AUTH_MESSAGES.REFRESH_TOKEN_INVALID);
    }

    const user = await this.usersService.findById(payload.sub);
    if (!user.isActive) {
      throw new UnauthorizedException(USER_MESSAGES.ACCOUNT_IS_BLOCKED);
    }

    // Revoke old refresh token (Token Rotation)
    storedToken.isRevoked = true;
    await this.refreshTokenRepo.save(storedToken);

    const tokens = await this.issueTokenPair(user, meta);

    return {
      message: AUTH_MESSAGES.TOKEN_REFRESHED,
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  async logout(rawRefreshToken: string | undefined) {
    if (rawRefreshToken) {
      const tokenHash = this.hashToken(rawRefreshToken);
      await this.refreshTokenRepo.update(
        { tokenHash, isRevoked: false },
        { isRevoked: true },
      );
    }

    return {
      message: AUTH_MESSAGES.LOGOUT_SUCCESS,
    };
  }

  // ===========================================================================
  // 4. Internal Helpers
  // ===========================================================================

  private async issueTokenPair(user: User, meta?: RequestMeta) {
    const payload: JwtPayload = {
      sub: user.id,
      phone: user.phone,
      role: user.role,
    };

    const accessOptions: JwtSignOptions = {
      secret: this.configService.getOrThrow<string>('jwt.accessSecret'),
      expiresIn: this.configService.getOrThrow<JwtSignOptions['expiresIn']>(
        'jwt.accessExpiresIn',
      ),
    };

    const refreshOptions: JwtSignOptions = {
      secret: this.configService.getOrThrow<string>('jwt.refreshSecret'),
      expiresIn: this.configService.getOrThrow<JwtSignOptions['expiresIn']>(
        'jwt.refreshExpiresIn',
      ),
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, accessOptions),
      this.jwtService.signAsync(payload, refreshOptions),
    ]);

    const refreshDays = this.configService.get<number>(
      'jwt.refreshExpiresDays',
      30,
    );
    const expiresAt = new Date(Date.now() + refreshDays * 24 * 60 * 60 * 1000);

    const tokenEntity = this.refreshTokenRepo.create({
      userId: user.id,
      tokenHash: this.hashToken(refreshToken),
      expiresAt,
      userAgent: meta?.userAgent?.slice(0, 255) || null,
      ipAddress: meta?.ipAddress || null,
    });
    await this.refreshTokenRepo.save(tokenEntity);

    return { accessToken, refreshToken };
  }

  private generateOtpCode(): string {
    return crypto.randomInt(10000, 99999).toString();
  }

  private hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }
}
