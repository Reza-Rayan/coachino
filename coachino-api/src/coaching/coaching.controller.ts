import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query, } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiParam, ApiResponse, ApiTags, } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { CoachingService } from './coaching.service';
import { AddClientDto } from './dto/add-client.dto';
import { ExtendClientDto } from './dto/extend-client.dto';
import { UpdateAssessmentDto } from './dto/update-assessment.dto';
import { GetMyClientsQueryDto } from './dto/get-my-clients-query.dto';
import { Auth, CurrentUser } from '../common/decorators/auth.decorator';
import { UserRole } from '../common/enums';

@ApiTags('Coaching')
@ApiBearerAuth('access-token')
@Controller('coaching')
export class CoachingController {
  constructor(private readonly coachingService: CoachingService) {}

  // ===========================================================================
  // 1. Coach Endpoints (@Auth(UserRole.COACH))
  // ===========================================================================

  @Auth(UserRole.COACH)
  @Throttle({ default: { limit: 15, ttl: 120000 } })
  @Post('clients')
  @ApiOperation({
    summary:
      'Add a new client by phone number (Auto-creates client account if needed & checks maxClients capacity)',
  })
  @ApiResponse({ status: 201, description: 'Client added successfully' })
  @ApiResponse({
    status: 403,
    description: 'No active subscription or maxClients limit reached',
  })
  @ApiResponse({
    status: 409,
    description: 'Client is already active under this coach',
  })
  addClient(@CurrentUser('id') coachId: string, @Body() dto: AddClientDto) {
    return this.coachingService.addClient(coachId, dto);
  }

  @Auth(UserRole.COACH)
  @Get('clients')
  @ApiOperation({
    summary: 'Get paginated list of coach clients and current capacity summary',
  })
  @ApiResponse({
    status: 200,
    description: 'Coach clients list retrieved successfully',
  })
  getMyClients(
    @CurrentUser('id') coachId: string,
    @Query() query: GetMyClientsQueryDto,
  ) {
    return this.coachingService.getMyClients(coachId, query);
  }

  @Auth(UserRole.COACH)
  @Get('clients/:relationshipId')
  @ApiOperation({
    summary: 'Get full client profile and body assessment details (Coach only)',
  })
  @ApiParam({
    name: 'relationshipId',
    description: 'CoachClient relationship UUID',
  })
  @ApiResponse({ status: 200, description: 'Client details retrieved' })
  @ApiResponse({ status: 404, description: 'Relationship not found' })
  getClientDetails(
    @CurrentUser('id') coachId: string,
    @Param('relationshipId', ParseUUIDPipe) relationshipId: string,
  ) {
    return this.coachingService.getClientDetailsForCoach(
      coachId,
      relationshipId,
    );
  }

  @Auth(UserRole.COACH)
  @Patch('clients/:relationshipId/extend')
  @ApiOperation({
    summary: 'Extend or reactivate client coaching period (Coach only)',
  })
  @ApiParam({
    name: 'relationshipId',
    description: 'CoachClient relationship UUID',
  })
  @ApiResponse({ status: 200, description: 'Client period extended' })
  extendClient(
    @CurrentUser('id') coachId: string,
    @Param('relationshipId', ParseUUIDPipe) relationshipId: string,
    @Body() dto: ExtendClientDto,
  ) {
    return this.coachingService.extendClientDuration(
      coachId,
      relationshipId,
      dto,
    );
  }

  @Auth(UserRole.COACH)
  @Delete('clients/:relationshipId')
  @ApiOperation({
    summary:
      'Cancel/deactivate a client relationship to free up capacity (Coach only)',
  })
  @ApiParam({
    name: 'relationshipId',
    description: 'CoachClient relationship UUID',
  })
  @ApiResponse({ status: 200, description: 'Client removed from active list' })
  removeClient(
    @CurrentUser('id') coachId: string,
    @Param('relationshipId', ParseUUIDPipe) relationshipId: string,
  ) {
    return this.coachingService.removeClient(coachId, relationshipId);
  }

  // ===========================================================================
  // 2. Client Endpoints (@Auth())
  // ===========================================================================

  @Auth()
  @Get('my-coaches')
  @ApiOperation({
    summary: 'Get list of coaches assigned to current client',
  })
  @ApiResponse({ status: 200, description: 'Client coaches retrieved' })
  getMyCoaches(@CurrentUser('id') clientId: string) {
    return this.coachingService.getMyCoaches(clientId);
  }

  @Auth()
  @Patch('my-coaches/:relationshipId/assessment')
  @ApiOperation({
    summary: 'Submit or update client body assessment and progress photos',
    description:
      'Upload progress photos first via POST /uploads?folder=progress and pass URLs in progressPhotoUrls.',
  })
  @ApiParam({
    name: 'relationshipId',
    description: 'CoachClient relationship UUID',
  })
  @ApiResponse({ status: 200, description: 'Assessment updated successfully' })
  updateMyAssessment(
    @CurrentUser('id') clientId: string,
    @Param('relationshipId', ParseUUIDPipe) relationshipId: string,
    @Body() dto: UpdateAssessmentDto,
  ) {
    return this.coachingService.updateMyAssessment(
      clientId,
      relationshipId,
      dto,
    );
  }
}
