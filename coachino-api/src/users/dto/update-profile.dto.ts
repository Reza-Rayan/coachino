import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class UpdateProfileDto {
  @ApiPropertyOptional({
    example: 'رضا حسین‌زاده',
    description: 'نام و نام خانوادگی',
  })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  fullName?: string;

  @ApiPropertyOptional({ example: 'https://cdn.coachino.me/avatars/1.jpg' })
  @IsOptional()
  @IsString()
  avatarUrl?: string;
}
