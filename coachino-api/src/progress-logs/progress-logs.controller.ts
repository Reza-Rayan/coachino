import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { ProgressLogsService } from './progress-logs.service';
import { UpsertProgressLogDto } from './dto/upsert-progress-log.dto';
import { GetProgressLogsQueryDto } from './dto/get-progress-logs-query.dto';
import { Auth, CurrentUser } from '../common/decorators/auth.decorator';
import { UserRole } from '../common/enums';

@ApiTags('Progress Logs')
@ApiBearerAuth('access-token')
@Controller('progress-logs')
export class ProgressLogsController {
  constructor(private readonly progressLogsService: ProgressLogsService) {}

  // ===========================================================================
  // 1. Client Endpoints (@Auth())
  // ===========================================================================

  @Auth()
  @Throttle({ default: { limit: 30, ttl: 120000 } })
  @Post()
  @ApiOperation({
    summary:
      'Submit or update daily workout/diet progress log and weight (Client)',
  })
  @ApiResponse({
    status: 201,
    description: 'Progress log created or updated successfully',
  })
  upsertLog(
    @CurrentUser('id') clientId: string,
    @Body() dto: UpsertProgressLogDto,
  ) {
    return this.progressLogsService.upsertLog(clientId, dto);
  }

  @Auth()
  @Get('my')
  @ApiOperation({
    summary: 'Get paginated progress log history for current client',
  })
  @ApiResponse({ status: 200, description: 'Client progress logs retrieved' })
  getMyLogs(
    @CurrentUser('id') clientId: string,
    @Query() query: GetProgressLogsQueryDto,
  ) {
    return this.progressLogsService.getMyLogs(clientId, query);
  }

  @Auth()
  @Get('my/summary')
  @ApiOperation({
    summary:
      'Get adherence percentage and weight trend chart data for current client',
  })
  @ApiResponse({
    status: 200,
    description: 'Client progress summary retrieved',
  })
  getMyProgressSummary(@CurrentUser('id') clientId: string) {
    return this.progressLogsService.getMyProgressSummary(clientId);
  }

  @Auth()
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a progress log entry (Client)' })
  @ApiParam({ name: 'id', description: 'ProgressLog UUID' })
  @ApiResponse({ status: 200, description: 'Progress log deleted' })
  removeMyLog(
    @CurrentUser('id') clientId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.progressLogsService.removeMyLog(clientId, id);
  }

  // ===========================================================================
  // 2. Coach Endpoints (@Auth(UserRole.COACH))
  // ===========================================================================

  @Auth(UserRole.COACH)
  @Get('client/:clientId')
  @ApiOperation({
    summary:
      'Get client adherence summary, weight trend, and daily logs (Coach only)',
  })
  @ApiParam({ name: 'clientId', description: 'Client User UUID' })
  @ApiResponse({
    status: 200,
    description: 'Client progress logs and summary retrieved',
  })
  getClientLogsForCoach(
    @CurrentUser('id') coachId: string,
    @Param('clientId', ParseUUIDPipe) clientId: string,
    @Query() query: GetProgressLogsQueryDto,
  ) {
    return this.progressLogsService.getClientLogsForCoach(
      coachId,
      clientId,
      query,
    );
  }
}
