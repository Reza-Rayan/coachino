import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { CoachProfile } from './entities/coach-profile.entity';
import { UserRole } from '../common/enums';
import { USER_MESSAGES } from '../common/messages/users.messages';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpsertCoachProfileDto } from './dto/upsert-coach-profile.dto';
import { GetUsersQueryDto } from './dto/get-users-query.dto';
import { GetCoachesQueryDto } from './dto/get-coaches-query.dto';
import { AppCacheService } from '../common/cache/app-cache.service';
import { CACHE_KEYS, CACHE_TTL } from '../common/cache/cache.constants';
import { UploadsService } from '../uploads/uploads.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(CoachProfile)
    private readonly coachProfileRepo: Repository<CoachProfile>,
    private readonly cacheService: AppCacheService,
    private readonly uploadsService: UploadsService,
  ) {}

  // ===========================================================================
  // 1. User Lookup & Retrieval
  // ===========================================================================

  async findAll(query: GetUsersQueryDto) {
    const { page = 1, limit = 10, search, role, isActive } = query;
    const skip = (page - 1) * limit;

    const qb = this.userRepo
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.coachProfile', 'coachProfile')
      .orderBy('user.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    if (search?.trim()) {
      qb.andWhere('(user.phone ILIKE :search OR user.fullName ILIKE :search)', {
        search: `%${search.trim()}%`,
      });
    }

    if (role) {
      qb.andWhere('user.role = :role', { role });
    }

    if (typeof isActive === 'boolean') {
      qb.andWhere('user.isActive = :isActive', { isActive });
    }

    const [items, total] = await qb.getManyAndCount();

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepo.findOne({
      where: { id },
      relations: {
        coachProfile: true,
      },
    });
    if (!user) {
      throw new NotFoundException(USER_MESSAGES.NOT_FOUND);
    }
    return user;
  }

  async findByPhone(phone: string): Promise<User | null> {
    return this.userRepo.findOne({
      where: { phone },
      relations: {
        coachProfile: true,
      },
    });
  }

  async findOrCreateByPhone(phone: string): Promise<User> {
    let user = await this.findByPhone(phone);
    if (!user) {
      user = this.userRepo.create({
        phone,
        role: UserRole.CLIENT,
      });
      user = await this.userRepo.save(user);
    }
    return user;
  }

  // ===========================================================================
  // 2. User Profile Management
  // ===========================================================================

  async updateProfile(userId: string, dto: UpdateProfileDto): Promise<User> {
    const user = await this.findById(userId);
    const oldAvatarUrl = user.avatarUrl;

    Object.assign(user, dto);
    const saved = await this.userRepo.save(user);

    if (
      dto.avatarUrl !== undefined &&
      oldAvatarUrl &&
      oldAvatarUrl !== dto.avatarUrl
    ) {
      await this.uploadsService.deleteFile(oldAvatarUrl);
    }

    if (user.coachProfile?.slug) {
      await this.invalidateCoachCaches(user.coachProfile.slug);
    }

    return saved;
  }

  // ===========================================================================
  // 3. Coach Profile & Public Page Management
  // ===========================================================================

  async findAllCoaches(query: GetCoachesQueryDto) {
    const { page = 1, limit = 10, search } = query;
    const normalizedSearch = search?.trim().toLowerCase() || '';
    const queryHash = `p=${page}:l=${limit}:s=${normalizedSearch}`;

    return this.cacheService.getOrSet(
      CACHE_KEYS.COACHES_LIST(queryHash),
      async () => {
        const skip = (page - 1) * limit;

        const qb = this.coachProfileRepo
          .createQueryBuilder('profile')
          .innerJoinAndSelect('profile.user', 'user')
          .where('user.isActive = :isActive', { isActive: true })
          .andWhere('user.role = :role', { role: UserRole.COACH })
          .orderBy('profile.createdAt', 'DESC')
          .skip(skip)
          .take(limit);

        if (search?.trim()) {
          qb.andWhere(
            '(user.fullName ILIKE :search OR profile.slug ILIKE :search OR profile.bio ILIKE :search)',
            { search: `%${search.trim()}%` },
          );
        }

        const [profiles, total] = await qb.getManyAndCount();

        const items = profiles.map((profile) => ({
          coachProfileId: profile.id,
          slug: profile.slug,
          fullName: profile.user.fullName,
          avatarUrl: profile.user.avatarUrl,
          bio: profile.bio,
          brandLogoUrl: profile.brandLogoUrl,
          pricingPlans: profile.pricingPlans,
        }));

        return {
          items,
          meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
          },
        };
      },
      CACHE_TTL.FIVE_MINUTES,
    );
  }

  async upsertCoachProfile(
    userId: string,
    dto: UpsertCoachProfileDto,
  ): Promise<CoachProfile> {
    const user = await this.findById(userId);
    const normalizedSlug = dto.slug.toLowerCase().trim();

    const existingSlug = await this.coachProfileRepo.findOne({
      where: { slug: normalizedSlug },
    });
    if (existingSlug && existingSlug.userId !== userId) {
      throw new ConflictException(USER_MESSAGES.SLUG_ALREADY_EXISTS);
    }

    let profile = await this.coachProfileRepo.findOne({ where: { userId } });
    const previousSlug = profile?.slug;
    const oldBrandLogoUrl = profile?.brandLogoUrl;

    if (!profile) {
      profile = this.coachProfileRepo.create({
        userId,
        ...dto,
        slug: normalizedSlug,
      });
    } else {
      Object.assign(profile, {
        ...dto,
        slug: normalizedSlug,
      });
    }

    if (user.role === UserRole.CLIENT) {
      user.role = UserRole.COACH;
      await this.userRepo.save(user);
    }

    const savedProfile = await this.coachProfileRepo.save(profile);

    if (
      dto.brandLogoUrl !== undefined &&
      oldBrandLogoUrl &&
      oldBrandLogoUrl !== dto.brandLogoUrl
    ) {
      await this.uploadsService.deleteFile(oldBrandLogoUrl);
    }

    await this.invalidateCoachCaches(normalizedSlug, previousSlug);
    return savedProfile;
  }

  async getPublicCoachBySlug(slug: string) {
    const normalizedSlug = slug.toLowerCase().trim();

    return this.cacheService.getOrSet(
      CACHE_KEYS.COACH_BY_SLUG(normalizedSlug),
      async () => {
        const profile = await this.coachProfileRepo.findOne({
          where: { slug: normalizedSlug },
          relations: {
            user: true,
          },
        });

        if (!profile || !profile.user.isActive) {
          throw new NotFoundException(USER_MESSAGES.COACH_PAGE_NOT_FOUND);
        }

        return {
          coachProfileId: profile.id,
          slug: profile.slug,
          fullName: profile.user.fullName,
          avatarUrl: profile.user.avatarUrl,
          bio: profile.bio,
          brandLogoUrl: profile.brandLogoUrl,
          pricingPlans: profile.pricingPlans,
          paymentInfo: {
            cardNumber: profile.cardNumber,
            cardOwnerName: profile.cardOwnerName,
          },
        };
      },
      CACHE_TTL.FIVE_MINUTES,
    );
  }

  // ===========================================================================
  // 4. User Block & Unblock Management
  // ===========================================================================

  async blockUser(targetUserId: string, currentAdminId?: string) {
    if (currentAdminId && targetUserId === currentAdminId) {
      throw new BadRequestException(USER_MESSAGES.CANNOT_BLOCK_SELF);
    }

    const user = await this.findById(targetUserId);
    user.isActive = false;
    await this.userRepo.save(user);

    if (user.coachProfile?.slug) {
      await this.invalidateCoachCaches(user.coachProfile.slug);
    }

    return {
      message: USER_MESSAGES.USER_BLOCKED_SUCCESS,
      userId: user.id,
      isActive: user.isActive,
    };
  }

  async unblockUser(targetUserId: string) {
    const user = await this.findById(targetUserId);
    user.isActive = true;
    await this.userRepo.save(user);

    if (user.coachProfile?.slug) {
      await this.invalidateCoachCaches(user.coachProfile.slug);
    }

    return {
      message: USER_MESSAGES.USER_UNBLOCKED_SUCCESS,
      userId: user.id,
      isActive: user.isActive,
    };
  }

  // ===========================================================================
  // 5. Cache Helpers
  // ===========================================================================

  private async invalidateCoachCaches(slug: string, previousSlug?: string) {
    const tasks: Promise<void>[] = [
      this.cacheService.delByPrefix(CACHE_KEYS.COACHES_LIST_PREFIX),
      this.cacheService.del(CACHE_KEYS.COACH_BY_SLUG(slug)),
    ];

    if (previousSlug && previousSlug !== slug) {
      tasks.push(this.cacheService.del(CACHE_KEYS.COACH_BY_SLUG(previousSlug)));
    }

    await Promise.all(tasks);
  }
}
