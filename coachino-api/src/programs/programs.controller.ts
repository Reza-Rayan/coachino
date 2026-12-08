import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseEnumPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { ProgramsService } from './programs.service';
import { AiProgramService } from './ai-program.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { UpdateProgramDto } from './dto/update-program.dto';
import { AssignTemplateDto } from './dto/assign-template.dto';
import { GenerateAiProgramDto } from './dto/generate-ai-program.dto';
import { ProgramType } from './entities/program.entity';
import { Auth, CurrentUser } from '../common/decorators/auth.decorator';
import { UserRole } from '../common/enums';

@ApiTags('Programs')
@ApiBearerAuth('access-token')
@Controller('programs')
export class ProgramsController {
  constructor(
    private readonly programsService: ProgramsService,
    private readonly aiProgramService: AiProgramService,
  ) {}

  // ===========================================================================
  // 1. Coach Endpoints (@Auth(UserRole.COACH))
  // ===========================================================================

  @Auth(UserRole.COACH)
  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('ai-draft')
  @ApiOperation({
    summary:
      'Generate an AI-assisted workout or diet program draft using client assessment data (Coach only)',
    description:
      'Returns a structured draft matching CreateProgramDto so the coach can review, edit, and save it via POST /programs.',
  })
  @ApiResponse({
    status: 201,
    description: 'AI program draft generated successfully',
  })
  @ApiResponse({
    status: 403,
    description: 'Client is not active under this coach',
  })
  generateAiDraft(
    @CurrentUser('id') coachId: string,
    @Body() dto: GenerateAiProgramDto,
  ) {
    return this.aiProgramService.generateDraft(coachId, dto);
  }

  @Auth(UserRole.COACH)
  @Throttle({ default: { limit: 20, ttl: 120000 } })
  @Post()
  @ApiOperation({
    summary:
      'Create a workout/diet program for a client or save as reusable template',
  })
  @ApiResponse({ status: 201, description: 'Program created successfully' })
  @ApiResponse({
    status: 403,
    description: 'Client is not active under this coach',
  })
  create(@CurrentUser('id') coachId: string, @Body() dto: CreateProgramDto) {
    return this.programsService.create(coachId, dto);
  }

  @Auth(UserRole.COACH)
  @Get('templates')
  @ApiOperation({
    summary: 'Get coach reusable program templates (Coach only)',
  })
  @ApiQuery({ name: 'type', enum: ProgramType, required: false })
  @ApiResponse({ status: 200, description: 'Coach templates retrieved' })
  getTemplates(
    @CurrentUser('id') coachId: string,
    @Query('type', new ParseEnumPipe(ProgramType, { optional: true }))
    type?: ProgramType,
  ) {
    return this.programsService.getCoachTemplates(coachId, type);
  }

  @Auth(UserRole.COACH)
  @Throttle({ default: { limit: 20, ttl: 120000 } })
  @Post('templates/:templateId/assign')
  @ApiOperation({
    summary: 'Clone a reusable template and assign it to an active client',
  })
  @ApiParam({ name: 'templateId', description: 'Template Program UUID' })
  @ApiResponse({ status: 201, description: 'Template assigned to client' })
  assignTemplate(
    @CurrentUser('id') coachId: string,
    @Param('templateId', ParseUUIDPipe) templateId: string,
    @Body() dto: AssignTemplateDto,
  ) {
    return this.programsService.assignTemplateToClient(
      coachId,
      templateId,
      dto,
    );
  }

  @Auth(UserRole.COACH)
  @Get('client/:clientId')
  @ApiOperation({
    summary:
      'Get all programs assigned to a specific active client (Coach only)',
  })
  @ApiParam({ name: 'clientId', description: 'Client User UUID' })
  @ApiResponse({ status: 200, description: 'Client programs retrieved' })
  getClientPrograms(
    @CurrentUser('id') coachId: string,
    @Param('clientId', ParseUUIDPipe) clientId: string,
  ) {
    return this.programsService.getClientProgramsForCoach(coachId, clientId);
  }

  @Auth(UserRole.COACH)
  @Patch(':id')
  @ApiOperation({
    summary: 'Update or archive a program/template (Coach only)',
  })
  @ApiParam({ name: 'id', description: 'Program UUID' })
  @ApiResponse({ status: 200, description: 'Program updated successfully' })
  update(
    @CurrentUser('id') coachId: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateProgramDto,
  ) {
    return this.programsService.update(coachId, id, dto);
  }

  @Auth(UserRole.COACH)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a program or template (Coach only)' })
  @ApiParam({ name: 'id', description: 'Program UUID' })
  @ApiResponse({ status: 200, description: 'Program deleted successfully' })
  remove(
    @CurrentUser('id') coachId: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.programsService.remove(coachId, id);
  }

  // ===========================================================================
  // 2. Client Endpoints (@Auth())
  // ===========================================================================

  @Auth()
  @Get('my')
  @ApiOperation({
    summary: 'Get current client active workout and diet programs',
  })
  @ApiQuery({ name: 'type', enum: ProgramType, required: false })
  @ApiResponse({ status: 200, description: 'Client active programs retrieved' })
  getMyPrograms(
    @CurrentUser('id') clientId: string,
    @Query('type', new ParseEnumPipe(ProgramType, { optional: true }))
    type?: ProgramType,
  ) {
    return this.programsService.getMyActivePrograms(clientId, type);
  }
}
