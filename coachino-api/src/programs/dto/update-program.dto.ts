import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateProgramDto } from './create-program.dto';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';
import { ProgramStatus } from '../entities/program.entity';

export class UpdateProgramDto extends PartialType(
  OmitType(CreateProgramDto, ['clientId', 'isTemplate'] as const),
) {
  @ApiPropertyOptional({ enum: ProgramStatus })
  @IsOptional()
  @IsEnum(ProgramStatus)
  status?: ProgramStatus;
}
