import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';

export class CoachPricingPlanDto {
  @ApiProperty({ example: 'plan-30-days' })
  @IsString()
  @IsNotEmpty()
  id: string;

  @ApiProperty({ example: 'دوره یک ماهه (برنامه غذایی + تمرینی)' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 30 })
  @IsInt()
  @Min(7)
  durationDays: number;

  @ApiProperty({ example: 950000 })
  @IsInt()
  @Min(0)
  priceToman: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  includesDiet: boolean;

  @ApiProperty({ example: true })
  @IsBoolean()
  includesWorkout: boolean;
}

export class UpsertCoachProfileDto {
  @ApiProperty({
    example: 'reza-fit',
    description:
      'نام کاربری اختصاصی برای لینک مربی (فقط حروف کوچک انگلیسی، عدد و خط تیره)',
  })
  @IsString()
  @MinLength(3)
  @MaxLength(50)
  @Matches(/^[a-z0-9-]+$/, {
    message:
      'اسلاگ فقط می‌تواند شامل حروف کوچک انگلیسی، اعداد و خط تیره (-) باشد',
  })
  slug: string;

  @ApiPropertyOptional({
    example: 'مربی رسمی فدراسیون بدنسازی با ۸ سال سابقه طراحی تمرین و تغذیه',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  bio?: string;

  @ApiPropertyOptional({
    example: 'http://localhost:5000/uploads/brands/uuid.png',
    description:
      'آدرس لوگوی برند مربی دریافت‌شده از روت POST /uploads?folder=brands',
  })
  @IsOptional()
  @IsUrl({ require_tld: false }, { message: 'آدرس لوگوی برند معتبر نیست' })
  brandLogoUrl?: string;

  @ApiPropertyOptional({ example: '6037997123456789' })
  @IsOptional()
  @IsString()
  @Matches(/^\d{16}$/, { message: 'شماره کارت بانکی باید دقیقاً ۱۶ رقم باشد' })
  cardNumber?: string;

  @ApiPropertyOptional({ example: 'رضا حسین‌زاده' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  cardOwnerName?: string;

  @ApiPropertyOptional({ type: [CoachPricingPlanDto] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CoachPricingPlanDto)
  pricingPlans?: CoachPricingPlanDto[];
}
