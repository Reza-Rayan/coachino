import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, MoreThan, Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { UserRole } from '../common/enums';
import {
  CoachSubscription,
  SubscriptionStatus,
} from '../subscriptions/entities/coach-subscription.entity';
import { SubscriptionsService } from '../subscriptions/subscriptions.service';
import {
  CoachClient,
  CoachingStatus,
} from '../coaching/entities/coach-client.entity';
import {
  Program,
  ProgramStatus,
  ProgramType,
} from '../programs/entities/program.entity';
import { ProgressLog } from '../progress-logs/entities/progress-log.entity';
import { ProgressLogsService } from '../progress-logs/progress-logs.service';
import { AppCacheService } from '../common/cache/app-cache.service';
import { CACHE_KEYS, CACHE_TTL } from '../common/cache/cache.constants';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    @InjectRepository(CoachSubscription)
    private readonly subscriptionRepo: Repository<CoachSubscription>,
    @InjectRepository(CoachClient)
    private readonly coachClientRepo: Repository<CoachClient>,
    @InjectRepository(Program)
    private readonly programRepo: Repository<Program>,
    @InjectRepository(ProgressLog)
    private readonly progressLogRepo: Repository<ProgressLog>,
    private readonly subscriptionsService: SubscriptionsService,
    private readonly progressLogsService: ProgressLogsService,
    private readonly cacheService: AppCacheService,
  ) {}

  // ===========================================================================
  // 1. Coach Dashboard Overview
  // ===========================================================================

  async getCoachDashboard(coachId: string) {
    return this.cacheService.getOrSet(
      CACHE_KEYS.DASHBOARD_COACH(coachId),
      async () => {
        const now = new Date();
        const threeDaysLater = new Date(
          now.getTime() + 3 * 24 * 60 * 60 * 1000,
        );

        const [
          capacity,
          activeClientsCount,
          totalClientsCount,
          activeProgramsCount,
          templatesCount,
          expiringSoonList,
          recentLogs,
        ] = await Promise.all([
          this.subscriptionsService.getCoachActiveCapacity(coachId),
          this.coachClientRepo.count({
            where: {
              coachId,
              status: CoachingStatus.ACTIVE,
              expiresAt: MoreThan(now),
            },
          }),
          this.coachClientRepo.count({
            where: { coachId },
          }),
          this.programRepo.count({
            where: {
              coachId,
              isTemplate: false,
              status: ProgramStatus.ACTIVE,
            },
          }),
          this.programRepo.count({
            where: {
              coachId,
              isTemplate: true,
              status: ProgramStatus.ACTIVE,
            },
          }),
          this.coachClientRepo.find({
            where: {
              coachId,
              status: CoachingStatus.ACTIVE,
              expiresAt: Between(now, threeDaysLater),
            },
            relations: { client: true },
            order: { expiresAt: 'ASC' },
            take: 10,
          }),
          this.progressLogRepo.find({
            where: { coachId },
            relations: { client: true, program: true },
            order: { createdAt: 'DESC' },
            take: 6,
          }),
        ]);

        const remainingCapacity =
          capacity.maxClients !== null
            ? Math.max(0, capacity.maxClients - activeClientsCount)
            : null;

        return {
          subscription: {
            ...capacity,
            activeClientsCount,
            remainingCapacity,
          },
          stats: {
            activeClientsCount,
            totalClientsCount,
            activeProgramsCount,
            templatesCount,
            expiringSoonCount: expiringSoonList.length,
          },
          expiringSoonClients: expiringSoonList.map((rel) => ({
            relationshipId: rel.id,
            expiresAt: rel.expiresAt,
            client: {
              id: rel.client.id,
              fullName: rel.client.fullName,
              phone: rel.client.phone,
              avatarUrl: rel.client.avatarUrl,
            },
          })),
          recentClientLogs: recentLogs.map((log) => ({
            id: log.id,
            logDate: log.logDate,
            dayNumber: log.dayNumber,
            status: log.status,
            weightKg: log.weightKg,
            clientNote: log.clientNote,
            client: {
              id: log.client.id,
              fullName: log.client.fullName,
              avatarUrl: log.client.avatarUrl,
            },
            program: log.program
              ? {
                  id: log.program.id,
                  title: log.program.title,
                  type: log.program.type,
                }
              : null,
          })),
        };
      },
      CACHE_TTL.ONE_MINUTE,
    );
  }

  // ===========================================================================
  // 2. Admin Dashboard Overview
  // ===========================================================================

  async getAdminDashboard() {
    return this.cacheService.getOrSet(
      CACHE_KEYS.DASHBOARD_ADMIN,
      async () => {
        const now = new Date();
        const thirtyDaysAgo = new Date(
          now.getTime() - 30 * 24 * 60 * 60 * 1000,
        );

        const [
          totalUsers,
          totalCoaches,
          totalClients,
          pendingSubscriptionsCount,
          activeSubscriptionsCount,
          totalRevenueRaw,
          last30DaysRevenueRaw,
          recentPendingSubscriptions,
        ] = await Promise.all([
          this.userRepo.count(),
          this.userRepo.count({ where: { role: UserRole.COACH } }),
          this.userRepo.count({ where: { role: UserRole.CLIENT } }),
          this.subscriptionRepo.count({
            where: { status: SubscriptionStatus.PENDING },
          }),
          this.subscriptionRepo.count({
            where: {
              status: SubscriptionStatus.ACTIVE,
              expiresAt: MoreThan(now),
            },
          }),
          this.subscriptionRepo
            .createQueryBuilder('sub')
            .select('COALESCE(SUM(sub.paid_amount), 0)', 'total')
            .where('sub.status IN (:...statuses)', {
              statuses: [SubscriptionStatus.ACTIVE, SubscriptionStatus.EXPIRED],
            })
            .getRawOne<{ total: string }>(),
          this.subscriptionRepo
            .createQueryBuilder('sub')
            .select('COALESCE(SUM(sub.paid_amount), 0)', 'total')
            .where('sub.status IN (:...statuses)', {
              statuses: [SubscriptionStatus.ACTIVE, SubscriptionStatus.EXPIRED],
            })
            .andWhere('sub.reviewed_at >= :thirtyDaysAgo', { thirtyDaysAgo })
            .getRawOne<{ total: string }>(),
          this.subscriptionRepo.find({
            where: { status: SubscriptionStatus.PENDING },
            relations: { coach: true, plan: true },
            order: { createdAt: 'ASC' },
            take: 5,
          }),
        ]);

        return {
          users: {
            totalUsers,
            totalCoaches,
            totalClients,
          },
          subscriptions: {
            pendingCount: pendingSubscriptionsCount,
            activeCount: activeSubscriptionsCount,
            totalRevenue: Number(totalRevenueRaw?.total ?? 0),
            last30DaysRevenue: Number(last30DaysRevenueRaw?.total ?? 0),
          },
          recentPendingRequests: recentPendingSubscriptions.map((sub) => ({
            id: sub.id,
            paidAmount: sub.paidAmount,
            receiptUrl: sub.receiptUrl,
            trackingCode: sub.trackingCode,
            createdAt: sub.createdAt,
            coach: {
              id: sub.coach.id,
              fullName: sub.coach.fullName,
              phone: sub.coach.phone,
            },
            plan: {
              id: sub.plan.id,
              title: sub.plan.title,
            },
          })),
        };
      },
      CACHE_TTL.ONE_MINUTE,
    );
  }

  // ===========================================================================
  // 3. Client Dashboard Overview
  // ===========================================================================

  async getClientDashboard(clientId: string) {
    return this.cacheService.getOrSet(
      CACHE_KEYS.DASHBOARD_CLIENT(clientId),
      async () => {
        const now = new Date();

        const [
          activeRelationships,
          activeWorkoutCount,
          activeDietCount,
          progressSummary,
        ] = await Promise.all([
          this.coachClientRepo.find({
            where: {
              clientId,
              status: CoachingStatus.ACTIVE,
              expiresAt: MoreThan(now),
            },
            relations: {
              coach: {
                coachProfile: true,
              },
            },
            order: { expiresAt: 'ASC' },
          }),
          this.programRepo.count({
            where: {
              clientId,
              isTemplate: false,
              status: ProgramStatus.ACTIVE,
              type: ProgramType.WORKOUT,
            },
          }),
          this.programRepo.count({
            where: {
              clientId,
              isTemplate: false,
              status: ProgramStatus.ACTIVE,
              type: ProgramType.DIET,
            },
          }),
          this.progressLogsService.getMyProgressSummary(clientId),
        ]);

        return {
          activeCoaches: activeRelationships.map((rel) => ({
            relationshipId: rel.id,
            expiresAt: rel.expiresAt,
            hasAssessment: Boolean(rel.assessment),
            coach: {
              id: rel.coach.id,
              fullName: rel.coach.fullName,
              avatarUrl: rel.coach.avatarUrl,
              slug: rel.coach.coachProfile?.slug ?? null,
              brandLogoUrl: rel.coach.coachProfile?.brandLogoUrl ?? null,
            },
          })),
          programsSummary: {
            activeWorkoutCount,
            activeDietCount,
          },
          progressSummary,
        };
      },
      CACHE_TTL.ONE_MINUTE,
    );
  }
}
