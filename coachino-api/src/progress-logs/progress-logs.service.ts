import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  LogCompletionStatus,
  ProgressLog,
} from './entities/progress-log.entity';
import { UpsertProgressLogDto } from './dto/upsert-progress-log.dto';
import { GetProgressLogsQueryDto } from './dto/get-progress-logs-query.dto';
import { PROGRESS_LOG_MESSAGES } from '../common/messages/progress-log.messages';
import { Program, ProgramStatus } from '../programs/entities/program.entity';
import { CoachingService } from '../coaching/coaching.service';
import {
  CoachClient,
  CoachingStatus,
} from '../coaching/entities/coach-client.entity';
import { AppCacheService } from '../common/cache/app-cache.service';
import { CACHE_KEYS, CACHE_TTL } from '../common/cache/cache.constants';

@Injectable()
export class ProgressLogsService {
  constructor(
    @InjectRepository(ProgressLog)
    private readonly logRepo: Repository<ProgressLog>,
    @InjectRepository(Program)
    private readonly programRepo: Repository<Program>,
    @InjectRepository(CoachClient)
    private readonly coachClientRepo: Repository<CoachClient>,
    private readonly coachingService: CoachingService,
    private readonly cacheService: AppCacheService,
  ) {}

  // ===========================================================================
  // 1. Client Operations
  // ===========================================================================

  async upsertLog(clientId: string, dto: UpsertProgressLogDto) {
    const program = await this.programRepo.findOne({
      where: {
        id: dto.programId,
        clientId,
        isTemplate: false,
        status: ProgramStatus.ACTIVE,
      },
    });

    if (!program) {
      throw new NotFoundException(PROGRESS_LOG_MESSAGES.PROGRAM_NOT_ACCESSIBLE);
    }

    const dayExists = program.days.some((d) => d.dayNumber === dto.dayNumber);
    if (!dayExists) {
      throw new BadRequestException(PROGRESS_LOG_MESSAGES.INVALID_DAY_NUMBER);
    }

    const logDate = dto.logDate
      ? dto.logDate.slice(0, 10)
      : new Date().toISOString().slice(0, 10);

    let log = await this.logRepo.findOne({
      where: {
        clientId,
        programId: program.id,
        logDate,
      },
    });

    const isUpdate = Boolean(log);

    if (log) {
      log.dayNumber = dto.dayNumber;
      log.status = dto.status;
      if (dto.weightKg !== undefined) log.weightKg = dto.weightKg;
      if (dto.clientNote !== undefined) {
        log.clientNote = dto.clientNote?.trim() || null;
      }
      if (dto.photoUrl !== undefined) {
        log.photoUrl = dto.photoUrl || null;
      }
    } else {
      log = this.logRepo.create({
        clientId,
        coachId: program.coachId,
        programId: program.id,
        dayNumber: dto.dayNumber,
        logDate,
        status: dto.status,
        weightKg: dto.weightKg ?? null,
        clientNote: dto.clientNote?.trim() || null,
        photoUrl: dto.photoUrl ?? null,
      });
    }

    const saved = await this.logRepo.save(log);

    // Sync latest weight to active CoachClient assessment so AI always uses fresh weight
    if (dto.weightKg !== undefined && dto.weightKg !== null) {
      await this.syncLatestClientWeight(
        clientId,
        program.coachId,
        dto.weightKg,
      );
    }

    await this.cacheService.del(CACHE_KEYS.CLIENT_PROGRESS_SUMMARY(clientId));

    return {
      message: isUpdate
        ? PROGRESS_LOG_MESSAGES.UPDATED_SUCCESS
        : PROGRESS_LOG_MESSAGES.CREATED_SUCCESS,
      log: saved,
    };
  }

  async getMyLogs(clientId: string, query: GetProgressLogsQueryDto) {
    return this.getPaginatedLogsForClient(clientId, query);
  }

  async getMyProgressSummary(clientId: string) {
    return this.buildClientProgressSummary(clientId);
  }

  async removeMyLog(clientId: string, logId: string) {
    const log = await this.logRepo.findOne({
      where: { id: logId, clientId },
    });

    if (!log) {
      throw new NotFoundException(PROGRESS_LOG_MESSAGES.NOT_FOUND);
    }

    await this.logRepo.remove(log);
    await this.cacheService.del(CACHE_KEYS.CLIENT_PROGRESS_SUMMARY(clientId));

    return {
      message: PROGRESS_LOG_MESSAGES.DELETED_SUCCESS,
    };
  }

  // ===========================================================================
  // 2. Coach Operations
  // ===========================================================================

  async getClientLogsForCoach(
    coachId: string,
    clientId: string,
    query: GetProgressLogsQueryDto,
  ) {
    await this.coachingService.verifyActiveCoachClientAccess(coachId, clientId);

    const [logsResult, summary] = await Promise.all([
      this.getPaginatedLogsForClient(clientId, query, coachId),
      this.buildClientProgressSummary(clientId, coachId),
    ]);

    return {
      summary,
      ...logsResult,
    };
  }

  // ===========================================================================
  // 3. Shared Helpers
  // ===========================================================================

  private async getPaginatedLogsForClient(
    clientId: string,
    query: GetProgressLogsQueryDto,
    coachId?: string,
  ) {
    const { page = 1, limit = 15, programId } = query;
    const skip = (page - 1) * limit;

    const qb = this.logRepo
      .createQueryBuilder('log')
      .leftJoinAndSelect('log.program', 'program')
      .where('log.clientId = :clientId', { clientId })
      .orderBy('log.logDate', 'DESC')
      .addOrderBy('log.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    if (coachId) {
      qb.andWhere('log.coachId = :coachId', { coachId });
    }

    if (programId) {
      qb.andWhere('log.programId = :programId', { programId });
    }

    const [items, total] = await qb.getManyAndCount();

    return {
      items: items.map((item) => ({
        id: item.id,
        dayNumber: item.dayNumber,
        logDate: item.logDate,
        status: item.status,
        weightKg: item.weightKg,
        clientNote: item.clientNote,
        photoUrl: item.photoUrl,
        program: item.program
          ? {
              id: item.program.id,
              title: item.program.title,
              type: item.program.type,
            }
          : null,
        createdAt: item.createdAt,
      })),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  private async buildClientProgressSummary(clientId: string, coachId?: string) {
    const compute = async () => {
      const qb = this.logRepo
        .createQueryBuilder('log')
        .where('log.clientId = :clientId', { clientId })
        .orderBy('log.logDate', 'ASC');

      if (coachId) {
        qb.andWhere('log.coachId = :coachId', { coachId });
      }

      const allLogs = await qb.getMany();

      const totalLogs = allLogs.length;
      const completedCount = allLogs.filter(
        (l) => l.status === LogCompletionStatus.COMPLETED,
      ).length;
      const partialCount = allLogs.filter(
        (l) => l.status === LogCompletionStatus.PARTIAL,
      ).length;
      const skippedCount = allLogs.filter(
        (l) => l.status === LogCompletionStatus.SKIPPED,
      ).length;

      const adherenceRate =
        totalLogs > 0
          ? Math.round(
              ((completedCount + partialCount * 0.5) / totalLogs) * 100,
            )
          : 0;

      const weightHistory = allLogs
        .filter((l) => l.weightKg !== null && l.weightKg !== undefined)
        .map((l) => ({
          date: l.logDate,
          weightKg: l.weightKg as number,
        }));

      const latestWeight =
        weightHistory.length > 0
          ? weightHistory[weightHistory.length - 1].weightKg
          : null;

      return {
        totalLogs,
        completedCount,
        partialCount,
        skippedCount,
        adherenceRate,
        latestWeight,
        weightHistory: weightHistory.slice(-20), // Last 20 weight records for charts
      };
    };

    if (!coachId) {
      return this.cacheService.getOrSet(
        CACHE_KEYS.CLIENT_PROGRESS_SUMMARY(clientId),
        compute,
        CACHE_TTL.FIVE_MINUTES,
      );
    }

    return compute();
  }

  private async syncLatestClientWeight(
    clientId: string,
    coachId: string,
    weightKg: number,
  ) {
    const relationship = await this.coachClientRepo.findOne({
      where: {
        clientId,
        coachId,
        status: CoachingStatus.ACTIVE,
      },
    });

    if (!relationship) return;

    relationship.assessment = {
      ...(relationship.assessment ?? {}),
      weightKg,
      updatedAt: new Date().toISOString(),
    };

    await this.coachClientRepo.save(relationship);
    await this.cacheService.del(CACHE_KEYS.CLIENT_COACHES(clientId));
  }
}
