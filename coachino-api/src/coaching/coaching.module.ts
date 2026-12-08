import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoachingController } from './coaching.controller';
import { CoachingService } from './coaching.service';
import { CoachClient } from './entities/coach-client.entity';
import { User } from '../users/entities/user.entity';
import { UsersModule } from '../users/users.module';
import { SubscriptionsModule } from '../subscriptions/subscriptions.module';
import { PlansModule } from '../plans/plans.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([CoachClient, User]),
    UsersModule,
    SubscriptionsModule,
    PlansModule,
  ],
  controllers: [CoachingController],
  providers: [CoachingService],
  exports: [CoachingService],
})
export class CoachingModule {}
