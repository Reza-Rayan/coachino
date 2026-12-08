import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class SendOtpDto {
  @ApiProperty({
    example: '09123456789',
    description: 'Iranian mobile phone number starting with 09',
  })
  @IsString()
  @IsNotEmpty({ message: 'شماره موبایل الزامی است' })
  @Matches(/^09\d{9}$/, {
    message: 'فرمت شماره موبایل صحیح نیست (مثال: 09123456789)',
  })
  phone: string;
}
