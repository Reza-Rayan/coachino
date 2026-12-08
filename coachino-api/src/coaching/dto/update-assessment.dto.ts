import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdateAssessmentDto {
  @ApiPropertyOptional({ example: 27 })
  @IsOptional()
  @IsInt()
  @Min(10)
  @Max(100)
  age?: number;

  @ApiPropertyOptional({ enum: ['MALE', 'FEMALE'], example: 'MALE' })
  @IsOptional()
  @IsEnum(['MALE', 'FEMALE'])
  gender?: 'MALE' | 'FEMALE';

  @ApiPropertyOptional({ example: 178 })
  @IsOptional()
  @IsNumber()
  @Min(100)
  @Max(250)
  heightCm?: number;

  @ApiPropertyOptional({ example: 84.5 })
  @IsOptional()
  @IsNumber()
  @Min(25)
  @Max(300)
  weightKg?: number;

  @ApiPropertyOptional({ example: 'کاهش چربی شکمی و افزایش حجم عضلات سرشانه' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  goal?: string;

  @ApiPropertyOptional({ example: 'دیسک خفیف کمر در مهره L4-L5' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  medicalNotes?: string;

  @ApiPropertyOptional({
    example: ['http://localhost:5000/uploads/progress/uuid.jpg'],
    description:
      'لینک عکس‌های وضعیت بدنی آپلودشده در POST /uploads?folder=progress',
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(6)
  @IsUrl({ require_tld: false }, { each: true })
  progressPhotoUrls?: string[];
}
