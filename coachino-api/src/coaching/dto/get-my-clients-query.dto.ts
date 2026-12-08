import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { CoachingStatus } from '../entities/coach-client.entity';

export class GetMyClientsQueryDto {
  @ApiPropertyOptional({ default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ default: 10, minimum: 1, maximum: 50 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(50)
  limit?: number = 10;

  @ApiPropertyOptional({ enum: CoachingStatus })
  @IsOptional()
  @IsEnum(CoachingStatus)
  status?: CoachingStatus;

  @ApiPropertyOptional({
    description: 'جستجو بر اساس نام یا شماره موبایل شاگرد',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  search?: string;
}
