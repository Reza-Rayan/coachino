import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, LessThanOrEqual, Repository } from 'typeorm';
import {
  CoachSubscription,
  SubscriptionStatus,
} from '../subscriptions/entities/coach-subscription.entity';
import {
  CoachClient,
  CoachingStatus,
} from '../coaching/entities/coach-client.entity';
import { CoachProfile } from '../users/entities/coach-profile.entity';
import { CoachSubscriptionTier } from '../common/enums';
import { AppCacheService } from '../common/cache/app-cache.service';
import { CACHE_KEYS } from '../common/cache/cache.constants';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    @InjectRepository(CoachSubscription)
    private readonly subscriptionRepo: Repository<CoachSubscription>,
    @InjectRepository(CoachClient)
    private readonly coachClientRepo: Repository<CoachClient>,
    private readonly cacheService: AppCacheService,
    private readonly dataSource: DataSource,
  ) {}

  /**
   * Runs every hour to expire overdue coach subscriptions,
   * reset their CoachProfile tier to FREE, and invalidate capacity caches.
   */
  @Cron(CronExpression.EVERY_HOUR, {
    name: 'expire-coach-subscriptions',
    timeZone: 'Asia/Tehran',
  })
  async handleExpiredCoachSubscriptions(): Promise<void> {
    const now = new Date();

    const overdueSubs = await this.subscriptionRepo.find({
      where: {
        status: SubscriptionStatus.ACTIVE,
        expiresAt: LessThanOrEqual(now),
      },
      select: {
        id: true,
        coachId: true,
      },
    });

    if (overdueSubs.length === 0) {
      return;
    }

    const subIds = overdueSubs.map((s) => s.id);
    const affectedCoachIds = [...new Set(overdueSubs.map((s) => s.coachId))];

    await this.dataSource.transaction(async (manager) => {
      await manager.update(CoachSubscription, subIds, {
        status: SubscriptionStatus.EXPIRED,
      });

      for (const coachId of affectedCoachIds) {
        await manager.update(
          CoachProfile,
          { userId: coachId },
          {
            subscriptionTier: CoachSubscriptionTier.FREE,
            subscriptionExpiresAt: null,
          },
        );
      }
    });

    await Promise.all(
      affectedCoachIds.map((coachId) =>
        this.cacheService.del(CACHE_KEYS.COACH_CAPACITY(coachId)),
      ),
    );

    this.logger.log(
      `Expired ${subIds.length} coach subscription(s) for ${affectedCoachIds.length} coach(es).`,
    );
  }

  /**
   * Runs every hour to expire overdue client coaching periods
   * and free up coach active client capacity caches.
   */
  @Cron(CronExpression.EVERY_HOUR, {
    name: 'expire-client-relationships',
    timeZone: 'Asia/Tehran',
  })
  async handleExpiredClientRelationships(): Promise<void> {
    const now = new Date();

    const overdueRelationships = await this.coachClientRepo.find({
      where: {
        status: CoachingStatus.ACTIVE,
        expiresAt: LessThanOrEqual(now),
      },
      select: {
        id: true,
        clientId: true,
        coachId: true,
      },
    });

    if (overdueRelationships.length === 0) {
      return;
    }

    const relIds = overdueRelationships.map((r) => r.id);
    const affectedCoachIds = [
      ...new Set(overdueRelationships.map((r) => r.coachId)),
    ];
    const affectedClientIds = [
      ...new Set(overdueRelationships.map((r) => r.clientId)),
    ];

    await this.coachClientRepo.update(relIds, {
      status: CoachingStatus.EXPIRED,
    });

    await Promise.all([
      ...affectedCoachIds.map((coachId) =>
        this.cacheService.del(CACHE_KEYS.COACH_ACTIVE_CLIENTS_COUNT(coachId)),
      ),
      ...affectedClientIds.map((clientId) =>
        this.cacheService.del(CACHE_KEYS.CLIENT_COACHES(clientId)),
      ),
    ]);

    this.logger.log(
      `Expired ${relIds.length} client coaching period(s) across ${affectedCoachIds.length} coach(es).`,
    );
  }
}
