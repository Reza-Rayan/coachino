import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length, Matches } from 'class-validator';

export class VerifyOtpDto {
  @ApiProperty({
    example: '09123456789',
    description: 'Iranian mobile phone number',
  })
  @IsString()
  @IsNotEmpty({ message: 'شماره موبایل الزامی است' })
  @Matches(/^09\d{9}$/, {
    message: 'فرمت شماره موبایل صحیح نیست',
  })
  phone: string;

  @ApiProperty({
    example: '12345',
    description: '5-digit OTP verification code',
  })
  @IsString()
  @IsNotEmpty({ message: 'کد تایید الزامی است' })
  @Length(5, 5, { message: 'کد تایید باید ۵ رقمی باشد' })
  code: string;
}
