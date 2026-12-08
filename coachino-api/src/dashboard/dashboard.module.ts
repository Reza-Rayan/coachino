import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { User } from '../users/entities/user.entity';
import { CoachSubscription } from '../subscriptions/entities/coach-subscription.entity';
import { CoachClient } from '../coaching/entities/coach-client.entity';
import { Program } from '../programs/entities/program.entity';
import { ProgressLog } from '../progress-logs/entities/progress-log.entity';
import { SubscriptionsModule } from '../subscriptions/subscriptions.module';
import { ProgressLogsModule } from '../progress-logs/progress-logs.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      CoachSubscription,
      CoachClient,
      Program,
      ProgressLog,
    ]),
    SubscriptionsModule,
    ProgressLogsModule,
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
