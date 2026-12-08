import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class AddClientDto {
  @ApiProperty({
    example: '09123456789',
    description: 'شماره موبایل شاگرد (در صورت نبود حساب، خودکار ساخته می‌شود)',
  })
  @IsString()
  @IsNotEmpty({ message: 'شماره موبایل شاگرد الزامی است' })
  @Matches(/^09\d{9}$/, {
    message: 'فرمت شماره موبایل معتبر نیست (مثال: 09123456789)',
  })
  phone: string;

  @ApiPropertyOptional({
    example: 'علی محمدی',
    description:
      'نام و نام خانوادگی شاگرد (در صورت خالی بودن در پروفایل ثبت می‌شود)',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  fullName?: string;

  @ApiPropertyOptional({
    example: 30,
    default: 30,
    description: 'مدت اعتبار دوره شاگرد به روز (پیش‌فرض ۳۰ روز)',
  })
  @IsOptional()
  @IsInt({ message: 'مدت دوره باید عدد صحیح باشد' })
  @Min(1, { message: 'حداقل مدت دوره ۱ روز است' })
  @Max(365, { message: 'حداکثر مدت دوره ۳۶۵ روز است' })
  durationDays?: number = 30;

  @ApiPropertyOptional({
    example: 'هدف کاهش وزن - پرداخت کارت به کارت انجام شد',
    description: 'یادداشت خصوصی مربی درباره این شاگرد',
  })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  coachNote?: string;
}
