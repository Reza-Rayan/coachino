import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class AssignTemplateDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID('4', { message: 'شناسه شاگرد معتبر نیست' })
  @IsNotEmpty()
  clientId: string;

  @ApiPropertyOptional({
    example: 'برنامه اختصاصی علی - ماه اول',
    description: 'عنوان سفارشی جدید (در صورت خالی بودن، عنوان قالب کپی می‌شود)',
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  customTitle?: string;
}
