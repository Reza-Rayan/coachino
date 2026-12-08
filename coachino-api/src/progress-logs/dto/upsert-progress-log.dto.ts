import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { LogCompletionStatus } from '../entities/progress-log.entity';

export class UpsertProgressLogDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'شناسه برنامه فعال شاگرد',
  })
  @IsUUID('4', { message: 'شناسه برنامه معتبر نیست' })
  @IsNotEmpty()
  programId: string;

  @ApiProperty({
    example: 1,
    description: 'شماره روز برنامه که انجام شده است',
  })
  @IsInt()
  @Min(1)
  @Max(31)
  dayNumber: number;

  @ApiPropertyOptional({
    example: '2026-12-05',
    description:
      'تاریخ گزارش (YYYY-MM-DD). در صورت ارسال نشدن، تاریخ امروز ثبت می‌شود',
  })
  @IsOptional()
  @IsDateString({}, { message: 'فرمت تاریخ باید YYYY-MM-DD باشد' })
  logDate?: string;

  @ApiProperty({
    enum: LogCompletionStatus,
    example: LogCompletionStatus.COMPLETED,
    description: 'وضعیت انجام برنامه در این روز',
  })
  @IsEnum(LogCompletionStatus)
  status: LogCompletionStatus;

  @ApiPropertyOptional({
    example: 82.4,
    description: 'وزن ثبت‌شده شاگرد در این روز به کیلوگرم (اختیاری)',
  })
  @IsOptional()
  @IsNumber()
  @Min(25)
  @Max(300)
  weightKg?: number;

  @ApiPropertyOptional({
    example: 'تمرین عالی بود، پرس سینه رو با ۵ کیلو افزایش وزنه زدم',
    description: 'یادداشت شاگرد برای مربی',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  clientNote?: string;

  @ApiPropertyOptional({
    example: 'http://localhost:5000/uploads/progress/uuid.jpg',
    description: 'لینک عکس پیشرفت آپلودشده در POST /uploads?folder=progress',
  })
  @IsOptional()
  @IsUrl({ require_tld: false })
  photoUrl?: string;
}
