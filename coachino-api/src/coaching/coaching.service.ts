import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, Repository } from 'typeorm';
import { CoachClient, CoachingStatus } from './entities/coach-client.entity';
import { AddClientDto } from './dto/add-client.dto';
import { ExtendClientDto } from './dto/extend-client.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';
import { GetMyClientsQueryDto } from './dto/get-my-clients-query.dto';
import { COACHING_MESSAGES } from '../common/messages/coaching.messages';
import { UsersService } from '../users/users.service';
import { SubscriptionsService } from '../subscriptions/subscriptions.service';
import { PlansService } from '../plans/plans.service';
import { AppCacheService } from '../common/cache/app-cache.service';
import { CACHE_KEYS, CACHE_TTL } from '../common/cache/cache.constants';
import { User } from '../users/entities/user.entity';

@Injectable()
export class CoachingService {
  constructor(
    @InjectRepository(CoachClient)
    private readonly coachClientRepo: Repository<CoachClient>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private readonly usersService: UsersService,
    private readonly subscriptionsService: SubscriptionsService,
    private readonly plansService: PlansService,
    private readonly cacheService: AppCacheService,
  ) {}

  // ===========================================================================
  // 1. Coach Operations
  // ===========================================================================

  async addClient(coachId: string, dto: AddClientDto) {
    // 1. Sync expired relationships first so capacity calculation is accurate
    await this.syncExpiredRelationshipsForCoach(coachId);

    // 2. Check coach subscription & capacity
    const capacity =
      await this.subscriptionsService.getCoachActiveCapacity(coachId);

    if (!capacity.hasActiveSubscription || capacity.maxClients === 0) {
      throw new ForbiddenException(COACHING_MESSAGES.NO_ACTIVE_SUBSCRIPTION);
    }

    const activeClientsCount = await this.getActiveClientsCount(coachId);
    const canAdd = this.plansService.canAcceptMoreClients(
      capacity.maxClients,
      activeClientsCount,
    );

    if (!canAdd) {
      throw new ForbiddenException(COACHING_MESSAGES.CAPACITY_LIMIT_REACHED);
    }

    // 3. Find or auto-create client user by phone
    const clientUser = await this.usersService.findOrCreateByPhone(dto.phone);

    if (clientUser.id === coachId) {
      throw new BadRequestException(COACHING_MESSAGES.CANNOT_ADD_SELF);
    }

    if (!clientUser.fullName && dto.fullName?.trim()) {
      clientUser.fullName = dto.fullName.trim();
      await this.userRepo.save(clientUser);
    }

    // 4. Prevent duplicate active relationship
    const existingActive = await this.coachClientRepo.findOne({
      where: {
        coachId,
        clientId: clientUser.id,
        status: CoachingStatus.ACTIVE,
      },
    });

    if (existingActive) {
      throw new ConflictException(COACHING_MESSAGES.CLIENT_ALREADY_ACTIVE);
    }

    // 5. Create active coaching relationship
    const now = new Date();
    const durationDays = dto.durationDays ?? 30;
    const expiresAt = new Date(
      now.getTime() + durationDays * 24 * 60 * 60 * 1000,
    );

    const relationship = this.coachClientRepo.create({
      coachId,
      clientId: clientUser.id,
      status: CoachingStatus.ACTIVE,
      startsAt: now,
      expiresAt,
      coachNote: dto.coachNote?.trim() || null,
    });

    const saved = await this.coachClientRepo.save(relationship);

    await this.invalidateCoachingCaches(coachId, clientUser.id);

    return {
      message: COACHING_MESSAGES.CLIENT_ADDED_SUCCESS,
      relationship: {
        ...saved,
        client: {
          id: clientUser.id,
          phone: clientUser.phone,
          fullName: clientUser.fullName,
          avatarUrl: clientUser.avatarUrl,
        },
      },
      capacitySummary: {
        activeClients: activeClientsCount + 1,
        maxClients: capacity.maxClients,
      },
    };
  }

  async getMyClients(coachId: string, query: GetMyClientsQueryDto) {
    await this.syncExpiredRelationshipsForCoach(coachId);

    const { page = 1, limit = 10, status, search } = query;
    const skip = (page - 1) * limit;

    const qb = this.coachClientRepo
      .createQueryBuilder('rel')
      .innerJoinAndSelect('rel.client', 'client')
      .where('rel.coachId = :coachId', { coachId })
      .orderBy('rel.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    if (status) {
      qb.andWhere('rel.status = :status', { status });
    }

    if (search?.trim()) {
      qb.andWhere(
        '(client.fullName ILIKE :search OR client.phone ILIKE :search)',
        { search: `%${search.trim()}%` },
      );
    }

    const [[items, total], capacity, activeCount] = await Promise.all([
      qb.getManyAndCount(),
      this.subscriptionsService.getCoachActiveCapacity(coachId),
      this.getActiveClientsCount(coachId),
    ]);

    return {
      capacity: {
        activeClients: activeCount,
        maxClients: capacity.maxClients,
        planTitle: capacity.planTitle,
      },
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getClientDetailsForCoach(coachId: string, relationshipId: string) {
    const relationship = await this.coachClientRepo.findOne({
      where: { id: relationshipId, coachId },
      relations: { client: true },
    });

    if (!relationship) {
      throw new NotFoundException(COACHING_MESSAGES.RELATIONSHIP_NOT_FOUND);
    }

    return relationship;
  }

  async extendClientDuration(
    coachId: string,
    relationshipId: string,
    dto: ExtendClientDto,
  ) {
    const relationship = await this.coachClientRepo.findOne({
      where: { id: relationshipId, coachId },
    });

    if (!relationship) {
      throw new NotFoundException(COACHING_MESSAGES.RELATIONSHIP_NOT_FOUND);
    }

    const now = new Date();
    // If currently expired or cancelled, check capacity before reactivating
    if (
      relationship.status !== CoachingStatus.ACTIVE ||
      relationship.expiresAt <= now
    ) {
      const capacity =
        await this.subscriptionsService.getCoachActiveCapacity(coachId);
      const activeClientsCount = await this.getActiveClientsCount(coachId);

      if (
        !capacity.hasActiveSubscription ||
        !this.plansService.canAcceptMoreClients(
          capacity.maxClients,
          activeClientsCount,
        )
      ) {
        throw new ForbiddenException(COACHING_MESSAGES.CAPACITY_LIMIT_REACHED);
      }
    }

    const baseDate =
      relationship.expiresAt > now ? relationship.expiresAt : now;
    relationship.expiresAt = new Date(
      baseDate.getTime() + dto.additionalDays * 24 * 60 * 60 * 1000,
    );
    relationship.status = CoachingStatus.ACTIVE;

    if (dto.coachNote !== undefined) {
      relationship.coachNote = dto.coachNote.trim() || null;
    }

    const updated = await this.coachClientRepo.save(relationship);
    await this.invalidateCoachingCaches(coachId, relationship.clientId);

    return {
      message: COACHING_MESSAGES.CLIENT_EXTENDED_SUCCESS,
      relationship: updated,
    };
  }

  async removeClient(coachId: string, relationshipId: string) {
    const relationship = await this.coachClientRepo.findOne({
      where: { id: relationshipId, coachId },
    });

    if (!relationship) {
      throw new NotFoundException(COACHING_MESSAGES.RELATIONSHIP_NOT_FOUND);
    }

    relationship.status = CoachingStatus.CANCELLED;
    await this.coachClientRepo.save(relationship);

    await this.invalidateCoachingCaches(coachId, relationship.clientId);

    return {
      message: COACHING_MESSAGES.CLIENT_REMOVED_SUCCESS,
    };
  }

  // ===========================================================================
  // 2. Client Operations
  // ===========================================================================

  async getMyCoaches(clientId: string) {
    return this.cacheService.getOrSet(
      CACHE_KEYS.CLIENT_COACHES(clientId),
      async () => {
        const relationships = await this.coachClientRepo.find({
          where: { clientId },
          relations: {
            coach: {
              coachProfile: true,
            },
          },
          order: { createdAt: 'DESC' },
        });

        return relationships.map((rel) => ({
          relationshipId: rel.id,
          status: rel.status,
          startsAt: rel.startsAt,
          expiresAt: rel.expiresAt,
          assessment: rel.assessment ?? null,
          coach: {
            id: rel.coach.id,
            fullName: rel.coach.fullName,
            avatarUrl: rel.coach.avatarUrl,
            slug: rel.coach.coachProfile?.slug ?? null,
            bio: rel.coach.coachProfile?.bio ?? null,
            brandLogoUrl: rel.coach.coachProfile?.brandLogoUrl ?? null,
          },
        }));
      },
      CACHE_TTL.FIVE_MINUTES,
    );
  }

  async updateMyAssessment(
    clientId: string,
    relationshipId: string,
    dto: UpdateAssessmentDto,
  ) {
    const relationship = await this.coachClientRepo.findOne({
      where: { id: relationshipId, clientId },
    });

    if (!relationship) {
      throw new NotFoundException(COACHING_MESSAGES.RELATIONSHIP_NOT_FOUND);
    }

    relationship.assessment = {
      ...(relationship.assessment ?? {}),
      ...dto,
      updatedAt: new Date().toISOString(),
    };

    const updated = await this.coachClientRepo.save(relationship);
    await this.cacheService.del(CACHE_KEYS.CLIENT_COACHES(clientId));

    return {
      message: COACHING_MESSAGES.ASSESSMENT_UPDATED_SUCCESS,
      assessment: updated.assessment,
    };
  }

  // ===========================================================================
  // 3. Shared Helpers (For Programs Module & Capacity Tracking)
  // ===========================================================================

  async getActiveClientsCount(coachId: string): Promise<number> {
    return this.cacheService.getOrSet(
      CACHE_KEYS.COACH_ACTIVE_CLIENTS_COUNT(coachId),
      () =>
        this.coachClientRepo.count({
          where: {
            coachId,
            status: CoachingStatus.ACTIVE,
            expiresAt: MoreThan(new Date()),
          },
        }),
      CACHE_TTL.FIVE_MINUTES,
    );
  }

  async verifyActiveCoachClientAccess(
    coachId: string,
    clientId: string,
  ): Promise<CoachClient> {
    const relationship = await this.coachClientRepo.findOne({
      where: {
        coachId,
        clientId,
        status: CoachingStatus.ACTIVE,
        expiresAt: MoreThan(new Date()),
      },
    });

    if (!relationship) {
      throw new ForbiddenException(COACHING_MESSAGES.RELATIONSHIP_NOT_FOUND);
    }

    return relationship;
  }

  private async syncExpiredRelationshipsForCoach(coachId: string) {
    const result = await this.coachClientRepo
      .createQueryBuilder()
      .update(CoachClient)
      .set({ status: CoachingStatus.EXPIRED })
      .where('coach_id = :coachId', { coachId })
      .andWhere('status = :status', { status: CoachingStatus.ACTIVE })
      .andWhere('expires_at <= :now', { now: new Date() })
      .execute();

    if (result.affected && result.affected > 0) {
      await this.cacheService.del(
        CACHE_KEYS.COACH_ACTIVE_CLIENTS_COUNT(coachId),
      );
    }
  }

  private async invalidateCoachingCaches(coachId: string, clientId: string) {
    await Promise.all([
      this.cacheService.del(CACHE_KEYS.COACH_ACTIVE_CLIENTS_COUNT(coachId)),
      this.cacheService.del(CACHE_KEYS.CLIENT_COACHES(clientId)),
    ]);
  }
}
