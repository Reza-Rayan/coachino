import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, MoreThan, Repository } from 'typeorm';
import {
  CoachSubscription,
  SubscriptionStatus,
} from './entities/coach-subscription.entity';
import { RequestSubscriptionDto } from './dto/request-subscription.dto';
import {
  ReviewAction,
  ReviewSubscriptionDto,
} from './dto/review-subscription.dto';
import { GetSubscriptionsQueryDto } from './dto/get-subscriptions-query.dto';
import { SUBSCRIPTION_MESSAGES } from '../common/messages/subscription.messages';
import { PlansService } from '../plans/plans.service';
import { Plan } from '../plans/entities/plan.entity';
import { CoachProfile } from '../users/entities/coach-profile.entity';
import { CoachSubscriptionTier } from '../common/enums';
import { AppCacheService } from '../common/cache/app-cache.service';
import { CACHE_KEYS, CACHE_TTL } from '../common/cache/cache.constants';

export interface CoachCapacityInfo {
  hasActiveSubscription: boolean;
  subscriptionId: string | null;
  planId: string | null;
  planTitle: string;
  maxClients: number | null; // null = unlimited, 0 = expired/no active plan
  expiresAt: Date | null;
}

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(CoachSubscription)
    private readonly subscriptionRepo: Repository<CoachSubscription>,
    @InjectRepository(CoachProfile)
    private readonly coachProfileRepo: Repository<CoachProfile>,
    @InjectRepository(Plan)
    private readonly planRepo: Repository<Plan>,
    private readonly plansService: PlansService,
    private readonly cacheService: AppCacheService,
    private readonly dataSource: DataSource,
  ) {}

  // ===========================================================================
  // 1. Coach Endpoints Logic
  // ===========================================================================

  async requestSubscription(coachId: string, dto: RequestSubscriptionDto) {
    const plan = await this.plansService.findById(dto.planId);
    if (!plan.isActive) {
      throw new BadRequestException(SUBSCRIPTION_MESSAGES.PLAN_INACTIVE);
    }

    const existingPending = await this.subscriptionRepo.findOne({
      where: {
        coachId,
        status: SubscriptionStatus.PENDING,
      },
    });

    if (existingPending) {
      throw new ConflictException(SUBSCRIPTION_MESSAGES.PENDING_EXISTS);
    }

    // Free plan: allowed only ONCE per coach lifetime
    if (plan.price === 0) {
      const hasUsedFreePlan = await this.hasCoachUsedFreePlan(coachId);
      if (hasUsedFreePlan) {
        throw new ConflictException(
          SUBSCRIPTION_MESSAGES.FREE_PLAN_ALREADY_USED,
        );
      }

      const saved = await this.activateFreePlanForCoach(
        coachId,
        plan,
        dto.trackingCode,
      );

      return {
        message: SUBSCRIPTION_MESSAGES.FREE_PLAN_ACTIVATED,
        subscription: saved,
      };
    }

    // Paid plan: receiptUrl is mandatory
    if (!dto.receiptUrl) {
      throw new BadRequestException(
        SUBSCRIPTION_MESSAGES.RECEIPT_REQUIRED_FOR_PAID,
      );
    }

    const subscription = this.subscriptionRepo.create({
      coachId,
      planId: plan.id,
      status: SubscriptionStatus.PENDING,
      paidAmount: plan.price,
      receiptUrl: dto.receiptUrl,
      trackingCode: dto.trackingCode ?? null,
    });

    const saved = await this.subscriptionRepo.save(subscription);

    return {
      message: SUBSCRIPTION_MESSAGES.REQUEST_SUBMITTED,
      subscription: saved,
    };
  }

  /**
   * Automatically activates the active free trial plan when a user becomes a COACH
   * for the first time (if an active free plan exists in DB).
   */
  async activateInitialFreeTrialIfEligible(coachId: string): Promise<void> {
    const hasUsed = await this.hasCoachUsedFreePlan(coachId);
    if (hasUsed) return;

    const freePlan = await this.planRepo.findOne({
      where: { price: 0, isActive: true },
      order: { sortOrder: 'ASC', createdAt: 'ASC' },
    });

    if (!freePlan) return;

    await this.activateFreePlanForCoach(coachId, freePlan);
  }

  async getMySubscriptions(coachId: string) {
    const [capacity, history] = await Promise.all([
      this.getCoachActiveCapacity(coachId),
      this.subscriptionRepo.find({
        where: { coachId },
        relations: { plan: true },
        order: { createdAt: 'DESC' },
      }),
    ]);

    return {
      currentCapacity: capacity,
      history,
    };
  }

  // ===========================================================================
  // 2. Admin Endpoints Logic
  // ===========================================================================

  async findAllForAdmin(query: GetSubscriptionsQueryDto) {
    const { page = 1, limit = 10, status, coachId } = query;
    const skip = (page - 1) * limit;

    const qb = this.subscriptionRepo
      .createQueryBuilder('sub')
      .leftJoinAndSelect('sub.coach', 'coach')
      .leftJoinAndSelect('sub.plan', 'plan')
      .orderBy('sub.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    if (status) {
      qb.andWhere('sub.status = :status', { status });
    }

    if (coachId) {
      qb.andWhere('sub.coachId = :coachId', { coachId });
    }

    const [items, total] = await qb.getManyAndCount();

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async reviewSubscription(
    subscriptionId: string,
    adminId: string,
    dto: ReviewSubscriptionDto,
  ) {
    const subscription = await this.subscriptionRepo.findOne({
      where: { id: subscriptionId },
      relations: { plan: true },
    });

    if (!subscription) {
      throw new NotFoundException(SUBSCRIPTION_MESSAGES.NOT_FOUND);
    }

    if (subscription.status !== SubscriptionStatus.PENDING) {
      throw new BadRequestException(SUBSCRIPTION_MESSAGES.ALREADY_REVIEWED);
    }

    if (dto.action === ReviewAction.REJECT) {
      if (!dto.adminNote?.trim()) {
        throw new BadRequestException(
          SUBSCRIPTION_MESSAGES.REJECT_REASON_REQUIRED,
        );
      }

      subscription.status = SubscriptionStatus.REJECTED;
      subscription.adminNote = dto.adminNote.trim();
      subscription.reviewedById = adminId;
      subscription.reviewedAt = new Date();

      const updated = await this.subscriptionRepo.save(subscription);

      return {
        message: SUBSCRIPTION_MESSAGES.REJECTED_SUCCESS,
        subscription: updated,
      };
    }

    // APPROVE flow inside transaction
    const now = new Date();
    const expiresAt = new Date(
      now.getTime() + subscription.plan.durationDays * 24 * 60 * 60 * 1000,
    );

    const updated = await this.dataSource.transaction(async (manager) => {
      await manager.update(
        CoachSubscription,
        {
          coachId: subscription.coachId,
          status: SubscriptionStatus.ACTIVE,
        },
        { status: SubscriptionStatus.EXPIRED },
      );

      subscription.status = SubscriptionStatus.ACTIVE;
      subscription.startsAt = now;
      subscription.expiresAt = expiresAt;
      subscription.adminNote = dto.adminNote?.trim() || null;
      subscription.reviewedById = adminId;
      subscription.reviewedAt = now;

      const savedSub = await manager.save(subscription);

      await this.syncCoachProfileTier(
        manager,
        subscription.coachId,
        subscription.plan.price === 0,
        expiresAt,
      );

      return savedSub;
    });

    await this.cacheService.del(
      CACHE_KEYS.COACH_CAPACITY(subscription.coachId),
    );

    return {
      message: SUBSCRIPTION_MESSAGES.APPROVED_SUCCESS,
      subscription: updated,
    };
  }

  // ===========================================================================
  // 3. Cached Capacity Helper (Used by Coaching / Relationships Module)
  // ===========================================================================

  async getCoachActiveCapacity(coachId: string): Promise<CoachCapacityInfo> {
    return this.cacheService.getOrSet(
      CACHE_KEYS.COACH_CAPACITY(coachId),
      async () => {
        const now = new Date();

        // Mark any expired active subscriptions as EXPIRED
        await this.subscriptionRepo
          .createQueryBuilder()
          .update(CoachSubscription)
          .set({ status: SubscriptionStatus.EXPIRED })
          .where('coach_id = :coachId', { coachId })
          .andWhere('status = :status', { status: SubscriptionStatus.ACTIVE })
          .andWhere('expires_at <= :now', { now })
          .execute();

        const activeSub = await this.subscriptionRepo.findOne({
          where: {
            coachId,
            status: SubscriptionStatus.ACTIVE,
            expiresAt: MoreThan(now),
          },
          relations: { plan: true },
          order: { expiresAt: 'DESC' },
        });

        if (!activeSub) {
          return {
            hasActiveSubscription: false,
            subscriptionId: null,
            planId: null,
            planTitle: 'بدون اشتراک فعال',
            maxClients: 0,
            expiresAt: null,
          };
        }

        return {
          hasActiveSubscription: true,
          subscriptionId: activeSub.id,
          planId: activeSub.planId,
          planTitle: activeSub.plan.title,
          maxClients: activeSub.plan.maxClients ?? null,
          expiresAt: activeSub.expiresAt ?? null,
        };
      },
      CACHE_TTL.FIVE_MINUTES,
    );
  }

  // ===========================================================================
  // 4. Internal Helpers
  // ===========================================================================

  private async hasCoachUsedFreePlan(coachId: string): Promise<boolean> {
    const count = await this.subscriptionRepo.count({
      where: {
        coachId,
        paidAmount: 0,
        status: In([SubscriptionStatus.ACTIVE, SubscriptionStatus.EXPIRED]),
      },
    });
    return count > 0;
  }

  private async activateFreePlanForCoach(
    coachId: string,
    plan: Plan,
    trackingCode?: string,
  ): Promise<CoachSubscription> {
    const now = new Date();
    const expiresAt = new Date(
      now.getTime() + plan.durationDays * 24 * 60 * 60 * 1000,
    );

    const saved = await this.dataSource.transaction(async (manager) => {
      await manager.update(
        CoachSubscription,
        { coachId, status: SubscriptionStatus.ACTIVE },
        { status: SubscriptionStatus.EXPIRED },
      );

      const subscription = manager.create(CoachSubscription, {
        coachId,
        planId: plan.id,
        status: SubscriptionStatus.ACTIVE,
        paidAmount: 0,
        receiptUrl: null,
        trackingCode: trackingCode ?? null,
        startsAt: now,
        expiresAt,
      });

      const created = await manager.save(subscription);

      await this.syncCoachProfileTier(manager, coachId, true, expiresAt);

      return created;
    });

    await this.cacheService.del(CACHE_KEYS.COACH_CAPACITY(coachId));
    return saved;
  }

  private async syncCoachProfileTier(
    manager: DataSource['manager'],
    coachId: string,
    isFreePlan: boolean,
    expiresAt: Date,
  ) {
    const tier = isFreePlan
      ? CoachSubscriptionTier.FREE
      : CoachSubscriptionTier.PRO;

    await manager.update(
      CoachProfile,
      { userId: coachId },
      {
        subscriptionTier: tier,
        subscriptionExpiresAt: expiresAt,
      },
    );
  }
}
