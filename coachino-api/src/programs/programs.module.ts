import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgramsController } from './programs.controller';
import { ProgramsService } from './programs.service';
import { AiProgramService } from './ai-program.service';
import { Program } from './entities/program.entity';
import { CoachingModule } from '../coaching/coaching.module';

@Module({
  imports: [TypeOrmModule.forFeature([Program]), CoachingModule],
  controllers: [ProgramsController],
  providers: [ProgramsService, AiProgramService],
  exports: [ProgramsService],
})
export class ProgramsModule {}
