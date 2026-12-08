import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  Max,
  MaxLength,
  Min,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { ProgramType } from '../entities/program.entity';

export class ProgramItemDto {
  @ApiProperty({ example: 'پرس سینه هالتر روی نیمکت صاف' })
  @IsString()
  @IsNotEmpty({ message: 'نام حرکت یا وعده غذایی الزامی است' })
  @MaxLength(150)
  name: string;

  @ApiPropertyOptional({ example: '4' })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  sets?: string;

  @ApiPropertyOptional({ example: '10-12' })
  @IsOptional()
  @IsString()
  @MaxLength(50)
  reps?: string;

  @ApiPropertyOptional({ example: 90 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(600)
  restSeconds?: number;

  @ApiPropertyOptional({ example: 450 })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(5000)
  calories?: number;

  @ApiPropertyOptional({ example: '40g پروتئین / 50g کربوهیدرات' })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  macros?: string;

  @ApiPropertyOptional({ example: 'تمرکز روی بخش منفی حرکت (۳ ثانیه)' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  notes?: string;

  @ApiPropertyOptional({ example: 'https://youtube.com/watch?v=example' })
  @IsOptional()
  @IsUrl({ require_tld: false })
  videoUrl?: string;
}

export class ProgramDayDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  @Max(31)
  dayNumber: number;

  @ApiProperty({ example: 'روز اول - سینه و جلو بازو' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title: string;

  @ApiProperty({ type: [ProgramItemDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(30)
  @ValidateNested({ each: true })
  @Type(() => ProgramItemDto)
  items: ProgramItemDto[];
}

export class CreateProgramDto {
  @ApiPropertyOptional({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'شناسه شاگرد (اگر isTemplate برابر true باشد اختیاری است)',
  })
  @ValidateIf((o: CreateProgramDto) => !o.isTemplate)
  @IsUUID('4', { message: 'شناسه شاگرد معتبر نیست' })
  @IsNotEmpty({ message: 'برای ثبت برنامه شاگرد، ارسال clientId الزامی است' })
  clientId?: string;

  @ApiProperty({ example: 'برنامه ۴ روزه هایپرتروفی - فاز اول' })
  @IsString()
  @IsNotEmpty({ message: 'عنوان برنامه الزامی است' })
  @MaxLength(150)
  title: string;

  @ApiProperty({ enum: ProgramType, example: ProgramType.WORKOUT })
  @IsEnum(ProgramType, { message: 'نوع برنامه باید WORKOUT یا DIET باشد' })
  type: ProgramType;

  @ApiPropertyOptional({
    example: false,
    default: false,
    description: 'ذخیره به عنوان قالب آماده مربی برای استفاده مجدد',
  })
  @IsOptional()
  @IsBoolean()
  isTemplate?: boolean = false;

  @ApiPropertyOptional({
    example: 'گرم کردن ۱۰ دقیقه‌ای قبل از شروع هر جلسه الزامی است',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1500)
  description?: string;

  @ApiProperty({ type: [ProgramDayDto] })
  @IsArray()
  @ArrayMinSize(1, { message: 'حداقل یک روز تمرینی یا غذایی باید ثبت شود' })
  @ArrayMaxSize(14)
  @ValidateNested({ each: true })
  @Type(() => ProgramDayDto)
  days: ProgramDayDto[];
}
