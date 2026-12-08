import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PlansService } from './plans.service';
import { CreatePlanDto } from './dto/create-plan.dto';
import { UpdatePlanDto } from './dto/update-plan.dto';
import { Auth } from '../common/decorators/auth.decorator';
import { UserRole } from '../common/enums';

@ApiTags('Plans')
@Controller('plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}

  // ===========================================================================
  // 1. Public Endpoints
  // ===========================================================================

  @Get()
  @ApiOperation({ summary: 'Get all active plans (Public)' })
  @ApiResponse({ status: 200, description: 'Active plans list retrieved' })
  findAllActive() {
    return this.plansService.findAllActive();
  }

  // ===========================================================================
  // 2. Admin Endpoints (@Auth(UserRole.ADMIN))
  // ===========================================================================

  @Auth(UserRole.ADMIN)
  @Get('admin')
  @ApiOperation({
    summary: 'Get all plans including inactive ones (Admin only)',
  })
  @ApiResponse({ status: 200, description: 'All plans list retrieved' })
  findAllForAdmin() {
    return this.plansService.findAllForAdmin();
  }

  @Auth(UserRole.ADMIN)
  @Post()
  @ApiOperation({
    summary: 'Create a new plan (Admin only)',
    description:
      'Optionally upload plan icon/image first via POST /uploads?folder=plans and pass the returned URL in imageUrl.',
  })
  @ApiResponse({ status: 201, description: 'Plan created successfully' })
  create(@Body() dto: CreatePlanDto) {
    return this.plansService.create(dto);
  }

  // ===========================================================================
  // 3. Single Plan & Mutation Endpoints
  // ===========================================================================

  @Get(':id')
  @ApiOperation({ summary: 'Get single plan details by ID (Public)' })
  @ApiParam({ name: 'id', description: 'Plan UUID' })
  @ApiResponse({ status: 200, description: 'Plan details retrieved' })
  @ApiResponse({ status: 404, description: 'Plan not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.plansService.findById(id);
  }

  @Auth(UserRole.ADMIN)
  @Patch(':id')
  @ApiOperation({
    summary: 'Update an existing plan (Admin only)',
    description:
      'If imageUrl is updated, the previous plan image file will be automatically deleted from storage.',
  })
  @ApiParam({ name: 'id', description: 'Plan UUID' })
  @ApiResponse({ status: 200, description: 'Plan updated successfully' })
  @ApiResponse({ status: 404, description: 'Plan not found' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdatePlanDto) {
    return this.plansService.update(id, dto);
  }

  @Auth(UserRole.ADMIN)
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a plan (Admin only)' })
  @ApiParam({ name: 'id', description: 'Plan UUID' })
  @ApiResponse({ status: 200, description: 'Plan deleted successfully' })
  @ApiResponse({ status: 404, description: 'Plan not found' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.plansService.remove(id);
  }
}
