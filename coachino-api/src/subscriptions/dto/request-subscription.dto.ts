import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class RequestSubscriptionDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'شناسه پلن انتخابی از لیست پلن‌های فعال',
  })
  @IsUUID('4', { message: 'شناسه پلن معتبر نیست' })
  @IsNotEmpty({ message: 'انتخاب پلن الزامی است' })
  planId: string;

  @ApiPropertyOptional({
    example: 'http://localhost:5000/uploads/receipts/uuid.jpg',
    description:
      'آدرس تصویر رسید پرداخت دریافت‌شده از POST /uploads?folder=receipts (برای پلن‌های غیررایگان الزامی است)',
  })
  @IsOptional()
  @IsUrl({ require_tld: false }, { message: 'آدرس تصویر رسید معتبر نیست' })
  receiptUrl?: string;

  @ApiPropertyOptional({
    example: '9845123654',
    description: 'شماره پیگیری تراکنش بانکی (اختیاری)',
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  trackingCode?: string;
}
