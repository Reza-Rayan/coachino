import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({ example: 'رضا حسین‌زاده' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  fullName?: string;

  @ApiPropertyOptional({
    example: 'http://localhost:5000/uploads/avatars/uuid.jpg',
    description:
      'آدرس تصویر آواتار دریافت‌شده از روت POST /uploads?folder=avatars',
  })
  @IsOptional()
  @IsUrl({ require_tld: false }, { message: 'آدرس تصویر آواتار معتبر نیست' })
  avatarUrl?: string;
}
