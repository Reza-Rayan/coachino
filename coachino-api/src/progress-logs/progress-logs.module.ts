import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgressLogsController } from './progress-logs.controller';
import { ProgressLogsService } from './progress-logs.service';
import { ProgressLog } from './entities/progress-log.entity';
import { Program } from '../programs/entities/program.entity';
import { CoachClient } from '../coaching/entities/coach-client.entity';
import { CoachingModule } from '../coaching/coaching.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ProgressLog, Program, CoachClient]),
    CoachingModule,
  ],
  controllers: [ProgressLogsController],
  providers: [ProgressLogsService],
  exports: [ProgressLogsService],
})
export class ProgressLogsModule {}
