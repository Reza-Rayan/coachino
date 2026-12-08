import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan } from './entities/plan.entity';
import { CreatePlanDto } from './dto/create-plan.dto';
import { UpdatePlanDto } from './dto/update-plan.dto';
import { PLAN_MESSAGES } from '../common/messages/plan.messages';
import { AppCacheService } from '../common/cache/app-cache.service';
import { CACHE_KEYS, CACHE_TTL } from '../common/cache/cache.constants';
import { UploadsService } from '../uploads/uploads.service';

@Injectable()
export class PlansService {
  constructor(
    @InjectRepository(Plan)
    private readonly planRepo: Repository<Plan>,
    private readonly cacheService: AppCacheService,
    private readonly uploadsService: UploadsService,
  ) {}

  async findAllActive(): Promise<Plan[]> {
    return this.cacheService.getOrSet(
      CACHE_KEYS.PLANS_ACTIVE,
      () =>
        this.planRepo.find({
          where: { isActive: true },
          order: {
            sortOrder: 'ASC',
            createdAt: 'ASC',
          },
        }),
      CACHE_TTL.TEN_MINUTES,
    );
  }

  async findAllForAdmin(): Promise<Plan[]> {
    return this.planRepo.find({
      order: {
        sortOrder: 'ASC',
        createdAt: 'ASC',
      },
    });
  }

  async findById(id: string): Promise<Plan> {
    return this.cacheService.getOrSet(
      CACHE_KEYS.PLAN_BY_ID(id),
      async () => {
        const plan = await this.planRepo.findOne({ where: { id } });
        if (!plan) {
          throw new NotFoundException(PLAN_MESSAGES.NOT_FOUND);
        }
        return plan;
      },
      CACHE_TTL.TEN_MINUTES,
    );
  }

  async create(dto: CreatePlanDto): Promise<Plan> {
    const plan = this.planRepo.create({
      ...dto,
      imageUrl: dto.imageUrl ?? null,
      maxClients: dto.maxClients ?? null,
    });
    const saved = await this.planRepo.save(plan);

    await this.cacheService.del(CACHE_KEYS.PLANS_ACTIVE);
    return saved;
  }

  async update(id: string, dto: UpdatePlanDto): Promise<Plan> {
    const plan = await this.planRepo.findOne({ where: { id } });
    if (!plan) {
      throw new NotFoundException(PLAN_MESSAGES.NOT_FOUND);
    }

    const oldImageUrl = plan.imageUrl;

    Object.assign(plan, dto);
    const updated = await this.planRepo.save(plan);

    if (
      dto.imageUrl !== undefined &&
      oldImageUrl &&
      oldImageUrl !== dto.imageUrl
    ) {
      await this.uploadsService.deleteFile(oldImageUrl);
    }

    await Promise.all([
      this.cacheService.del(CACHE_KEYS.PLANS_ACTIVE),
      this.cacheService.del(CACHE_KEYS.PLAN_BY_ID(id)),
    ]);

    return updated;
  }

  async remove(id: string) {
    const plan = await this.planRepo.findOne({ where: { id } });
    if (!plan) {
      throw new NotFoundException(PLAN_MESSAGES.NOT_FOUND);
    }

    const imageUrl = plan.imageUrl;
    await this.planRepo.remove(plan);

    if (imageUrl) {
      await this.uploadsService.deleteFile(imageUrl);
    }

    await Promise.all([
      this.cacheService.del(CACHE_KEYS.PLANS_ACTIVE),
      this.cacheService.del(CACHE_KEYS.PLAN_BY_ID(id)),
    ]);

    return { message: PLAN_MESSAGES.DELETED_SUCCESS };
  }

  canAcceptMoreClients(
    maxClients: number | null | undefined,
    currentActiveClients: number,
  ): boolean {
    if (maxClients === null || maxClients === undefined) {
      return true;
    }
    return currentActiveClients < maxClients;
  }
}
