import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class ExtendClientDto {
  @ApiProperty({
    example: 30,
    description: 'تعداد روز اضافه شدن به اعتبار دوره',
  })
  @IsInt()
  @Min(1)
  @Max(365)
  additionalDays: number;

  @ApiPropertyOptional({ example: 'تمدید دوره ماه دوم' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  coachNote?: string;
}
