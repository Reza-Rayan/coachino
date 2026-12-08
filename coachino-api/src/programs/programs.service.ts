import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Program, ProgramStatus, ProgramType } from './entities/program.entity';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';
import { AssignTemplateDto } from './dto/assign-template.dto';
import { PROGRAM_MESSAGES } from '../common/messages/program.messages';
import { CoachingService } from '../coaching/coaching.service';
import { AppCacheService } from '../common/cache/app-cache.service';
import { CACHE_KEYS, CACHE_TTL } from '../common/cache/cache.constants';

@Injectable()
export class ProgramsService {
  constructor(
    @InjectRepository(Program)
    private readonly programRepo: Repository<Program>,
    private readonly coachingService: CoachingService,
    private readonly cacheService: AppCacheService,
  ) {}

  // ===========================================================================
  // 1. Coach Operations
  // ===========================================================================

  async create(coachId: string, dto: CreateProgramDto) {
    const isTemplate = Boolean(dto.isTemplate);

    if (!isTemplate) {
      if (!dto.clientId) {
        throw new BadRequestException(
          PROGRAM_MESSAGES.CLIENT_REQUIRED_FOR_NON_TEMPLATE,
        );
      }
      await this.coachingService.verifyActiveCoachClientAccess(
        coachId,
        dto.clientId,
      );
    }

    const program = this.programRepo.create({
      coachId,
      clientId: isTemplate ? null : dto.clientId,
      title: dto.title.trim(),
      type: dto.type,
      status: ProgramStatus.ACTIVE,
      isTemplate,
      description: dto.description?.trim() || null,
      days: dto.days,
    });

    const saved = await this.programRepo.save(program);

    await this.invalidateProgramCaches(coachId, saved.clientId);

    return {
      message: PROGRAM_MESSAGES.CREATED_SUCCESS,
      program: saved,
    };
  }

  async getCoachTemplates(coachId: string, type?: ProgramType) {
    const templates = await this.cacheService.getOrSet(
      CACHE_KEYS.COACH_TEMPLATES(coachId),
      () =>
        this.programRepo.find({
          where: {
            coachId,
            isTemplate: true,
            status: ProgramStatus.ACTIVE,
          },
          order: { createdAt: 'DESC' },
        }),
      CACHE_TTL.TEN_MINUTES,
    );

    if (type) {
      return templates.filter((t) => t.type === type);
    }
    return templates;
  }

  async assignTemplateToClient(
    coachId: string,
    templateId: string,
    dto: AssignTemplateDto,
  ) {
    const template = await this.programRepo.findOne({
      where: {
        id: templateId,
        coachId,
        isTemplate: true,
      },
    });

    if (!template) {
      throw new NotFoundException(PROGRAM_MESSAGES.TEMPLATE_NOT_FOUND);
    }

    await this.coachingService.verifyActiveCoachClientAccess(
      coachId,
      dto.clientId,
    );

    const clonedProgram = this.programRepo.create({
      coachId,
      clientId: dto.clientId,
      title: dto.customTitle?.trim() || template.title,
      type: template.type,
      status: ProgramStatus.ACTIVE,
      isTemplate: false,
      description: template.description,
      days: structuredClone(template.days),
    });

    const saved = await this.programRepo.save(clonedProgram);
    await this.cacheService.del(
      CACHE_KEYS.CLIENT_ACTIVE_PROGRAMS(dto.clientId),
    );

    return {
      message: PROGRAM_MESSAGES.ASSIGNED_FROM_TEMPLATE_SUCCESS,
      program: saved,
    };
  }

  async getClientProgramsForCoach(coachId: string, clientId: string) {
    await this.coachingService.verifyActiveCoachClientAccess(coachId, clientId);

    return this.programRepo.find({
      where: {
        coachId,
        clientId,
        isTemplate: false,
      },
      order: { createdAt: 'DESC' },
    });
  }

  async update(coachId: string, programId: string, dto: UpdateProgramDto) {
    const program = await this.programRepo.findOne({
      where: { id: programId, coachId },
    });

    if (!program) {
      throw new NotFoundException(PROGRAM_MESSAGES.NOT_FOUND);
    }

    Object.assign(program, {
      ...dto,
      ...(dto.title !== undefined && { title: dto.title.trim() }),
      ...(dto.description !== undefined && {
        description: dto.description?.trim() || null,
      }),
    });

    const updated = await this.programRepo.save(program);
    await this.invalidateProgramCaches(coachId, program.clientId);

    return {
      message: PROGRAM_MESSAGES.UPDATED_SUCCESS,
      program: updated,
    };
  }

  async remove(coachId: string, programId: string) {
    const program = await this.programRepo.findOne({
      where: { id: programId, coachId },
    });

    if (!program) {
      throw new NotFoundException(PROGRAM_MESSAGES.NOT_FOUND);
    }

    const clientId = program.clientId;
    await this.programRepo.remove(program);

    await this.invalidateProgramCaches(coachId, clientId);

    return {
      message: PROGRAM_MESSAGES.DELETED_SUCCESS,
    };
  }

  // ===========================================================================
  // 2. Client Operations
  // ===========================================================================

  async getMyActivePrograms(clientId: string, type?: ProgramType) {
    const programs = await this.cacheService.getOrSet(
      CACHE_KEYS.CLIENT_ACTIVE_PROGRAMS(clientId),
      () =>
        this.programRepo.find({
          where: {
            clientId,
            isTemplate: false,
            status: ProgramStatus.ACTIVE,
          },
          relations: {
            coach: {
              coachProfile: true,
            },
          },
          order: { createdAt: 'DESC' },
        }),
      CACHE_TTL.FIVE_MINUTES,
    );

    const formatted = programs.map((prog) => ({
      id: prog.id,
      title: prog.title,
      type: prog.type,
      description: prog.description,
      days: prog.days,
      createdAt: prog.createdAt,
      updatedAt: prog.updatedAt,
      coach: {
        id: prog.coach.id,
        fullName: prog.coach.fullName,
        avatarUrl: prog.coach.avatarUrl,
        slug: prog.coach.coachProfile?.slug ?? null,
        brandLogoUrl: prog.coach.coachProfile?.brandLogoUrl ?? null,
      },
    }));

    if (type) {
      return formatted.filter((p) => p.type === type);
    }
    return formatted;
  }

  // ===========================================================================
  // 3. Cache Helpers
  // ===========================================================================

  private async invalidateProgramCaches(
    coachId: string,
    clientId?: string | null,
  ) {
    const tasks: Promise<void>[] = [
      this.cacheService.del(CACHE_KEYS.COACH_TEMPLATES(coachId)),
    ];

    if (clientId) {
      tasks.push(
        this.cacheService.del(CACHE_KEYS.CLIENT_ACTIVE_PROGRAMS(clientId)),
      );
    }

    await Promise.all(tasks);
  }
}
