import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { ProgramType } from '../entities/program.entity';

export class GenerateAiProgramDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'شناسه شاگرد فعال (اطلاعات بدنی او خودکار به AI ارسال می‌شود)',
  })
  @IsUUID('4', { message: 'شناسه شاگرد معتبر نیست' })
  @IsNotEmpty()
  clientId: string;

  @ApiProperty({
    enum: ProgramType,
    example: ProgramType.WORKOUT,
    description: 'نوع برنامه درخواستی: تمرینی (WORKOUT) یا تغذیه (DIET)',
  })
  @IsEnum(ProgramType)
  type: ProgramType;

  @ApiPropertyOptional({
    example: 4,
    default: 4,
    description: 'تعداد روزهای برنامه (مثلاً ۴ روز تمرین در هفته یا ۷ روز رژیم)',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(7)
  daysCount?: number = 4;

  @ApiProperty({
    example:
      'تمرکز روی عضلات سرشانه و زیربغل، سطح متوسط، تمرین در باشگاه مجهز، بدون حرکات پرفشار روی کمر',
    description: 'دستورالعمل و نظر تخصصی مربی برای طراحی برنامه',
  })
  @IsString()
  @IsNotEmpty({ message: 'توضیحات راهنما برای هوش مصنوعی الزامی است' })
  @MaxLength(1000)
  coachPrompt: string;
}
