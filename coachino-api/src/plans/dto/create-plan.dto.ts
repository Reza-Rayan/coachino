import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';

export class CreatePlanDto {
  @ApiProperty({ example: 'پلن حرفه‌ای (تا ۳۰ شاگرد)' })
  @IsString()
  @IsNotEmpty({ message: 'عنوان پلن الزامی است' })
  @MaxLength(120)
  title: string;

  @ApiPropertyOptional({
    example: 'مناسب مربیان فعال با امکان مدیریت همزمان ۳۰ شاگرد',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiPropertyOptional({
    example: 'http://localhost:5000/uploads/plans/uuid.png',
    description:
      'آدرس تصویر یا آیکون پلن دریافت‌شده از روت POST /uploads?folder=plans',
  })
  @IsOptional()
  @ValidateIf((_, value) => value !== null)
  @IsUrl({ require_tld: false }, { message: 'آدرس تصویر پلن معتبر نیست' })
  imageUrl?: string | null;

  @ApiProperty({ example: 30, description: 'مدت اعتبار پلن به روز' })
  @IsInt({ message: 'مدت زمان پلن باید عدد صحیح باشد' })
  @Min(1, { message: 'حداقل مدت زمان پلن ۱ روز است' })
  @Max(365, { message: 'حداکثر مدت زمان پلن ۳۶۵ روز است' })
  durationDays: number;

  @ApiProperty({
    example: 490000,
    description: 'مبلغ پلن به تومان (0 برای رایگان)',
  })
  @IsInt({ message: 'مبلغ پلن باید عدد صحیح باشد' })
  @Min(0, { message: 'مبلغ پلن نمی‌تواند منفی باشد' })
  price: number;

  @ApiPropertyOptional({
    example: 30,
    nullable: true,
    description: 'حداکثر تعداد شاگرد فعال (null برای نامحدود)',
  })
  @IsOptional()
  @ValidateIf((_, value) => value !== null)
  @IsInt({ message: 'سقف تعداد شاگرد باید عدد صحیح یا null باشد' })
  @Min(1, { message: 'حداقل ظرفیت شاگرد ۱ نفر است' })
  maxClients?: number | null;

  @ApiPropertyOptional({
    example: [
      'مدیریت تا ۳۰ شاگرد فعال',
      'طراحی برنامه تمرینی و تغذیه',
      'لینک اختصاصی مربی',
    ],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(15)
  @IsString({ each: true })
  features?: string[];

  @ApiPropertyOptional({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @ApiPropertyOptional({ example: 1, default: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
