import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';

export enum ReviewAction {
  APPROVE = 'APPROVE',
  REJECT = 'REJECT',
}

export class ReviewSubscriptionDto {
  @ApiProperty({
    enum: ReviewAction,
    example: ReviewAction.APPROVE,
    description: 'تایید (APPROVE) یا رد (REJECT) درخواست اشتراک',
  })
  @IsEnum(ReviewAction, { message: 'عملیات بررسی نامعتبر است' })
  action: ReviewAction;

  @ApiPropertyOptional({
    example: 'مبلغ واریزی با مبلغ پلن تطابق ندارد',
    description: 'توضیحات ادمین (در صورت رد درخواست الزامی است)',
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  adminNote?: string;
}
