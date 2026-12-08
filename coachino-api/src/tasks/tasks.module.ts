import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksService } from './tasks.service';
import { CoachSubscription } from '../subscriptions/entities/coach-subscription.entity';
import { CoachClient } from '../coaching/entities/coach-client.entity';
import { CoachProfile } from '../users/entities/coach-profile.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([CoachSubscription, CoachClient, CoachProfile]),
  ],
  providers: [TasksService],
})
export class TasksModule {}
