import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Put,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UpsertCoachProfileDto } from './dto/upsert-coach-profile.dto';
import { GetUsersQueryDto } from './dto/get-users-query.dto';
import { GetCoachesQueryDto } from './dto/get-coaches-query.dto';
import { Auth, CurrentUser } from '../common/decorators/auth.decorator';
import { UserRole } from '../common/enums';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // ===========================================================================
  // 1. Public Endpoints (Open by default)
  // ===========================================================================

  @Get('coaches')
  @ApiOperation({
    summary: 'Get paginated list of active coaches for public directory',
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated coaches list retrieved successfully',
  })
  findAllCoaches(@Query() query: GetCoachesQueryDto) {
    return this.usersService.findAllCoaches(query);
  }

  @Get('coaches/:slug')
  @ApiOperation({
    summary: 'Get public coach profile and pricing plans by slug',
  })
  @ApiParam({
    name: 'slug',
    example: 'reza-fit',
    description: 'Unique coach username slug',
  })
  @ApiResponse({
    status: 200,
    description: 'Public coach profile retrieved successfully',
  })
  @ApiResponse({
    status: 404,
    description: 'Coach profile not found or inactive',
  })
  getPublicCoach(@Param('slug') slug: string) {
    return this.usersService.getPublicCoachBySlug(slug);
  }

  // ===========================================================================
  // 2. Authenticated User Endpoints (@Auth())
  // ===========================================================================

  @Auth()
  @Get('me')
  @ApiOperation({ summary: 'Get current authenticated user profile' })
  @ApiResponse({ status: 200, description: 'Current user profile returned' })
  getMe(@CurrentUser('id') userId: string) {
    return this.usersService.findById(userId);
  }

  @Auth()
  @Patch('me')
  @ApiOperation({
    summary: 'Update current user basic profile (fullName & avatarUrl)',
    description:
      'Upload avatar first via POST /uploads?folder=avatars and pass the returned URL in avatarUrl.',
  })
  @ApiResponse({
    status: 200,
    description: 'User profile updated successfully',
  })
  updateMe(@CurrentUser('id') userId: string, @Body() dto: UpdateProfileDto) {
    return this.usersService.updateProfile(userId, dto);
  }

  @Auth()
  @Put('me/coach-profile')
  @ApiOperation({
    summary: 'Create or update coach profile and upgrade role to COACH',
    description:
      'Upload brand logo first via POST /uploads?folder=brands and pass the returned URL in brandLogoUrl.',
  })
  @ApiResponse({
    status: 200,
    description: 'Coach profile upserted successfully',
  })
  @ApiResponse({ status: 409, description: 'Coach slug already exists' })
  upsertCoachProfile(
    @CurrentUser('id') userId: string,
    @Body() dto: UpsertCoachProfileDto,
  ) {
    return this.usersService.upsertCoachProfile(userId, dto);
  }

  // ===========================================================================
  // 3. Admin Endpoints (@Auth(UserRole.ADMIN))
  // ===========================================================================

  @Auth(UserRole.ADMIN)
  @Get()
  @ApiOperation({
    summary: 'Get paginated list of all users with filters (Admin only)',
  })
  @ApiResponse({
    status: 200,
    description: 'Paginated users list returned successfully',
  })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  findAll(@Query() query: GetUsersQueryDto) {
    return this.usersService.findAll(query);
  }

  @Auth(UserRole.ADMIN)
  @Get(':id')
  @ApiOperation({
    summary: 'Get full user details by ID (Admin only)',
  })
  @ApiParam({ name: 'id', description: 'Target user UUID' })
  @ApiResponse({
    status: 200,
    description: 'User details retrieved successfully',
  })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @ApiResponse({ status: 404, description: 'User not found' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.findById(id);
  }

  @Auth(UserRole.ADMIN)
  @Patch(':id/block')
  @ApiOperation({ summary: 'Block a user account (Admin only)' })
  @ApiParam({ name: 'id', description: 'Target user UUID' })
  @ApiResponse({ status: 200, description: 'User blocked successfully' })
  @ApiResponse({ status: 400, description: 'Cannot block own account' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @ApiResponse({ status: 404, description: 'Target user not found' })
  blockUser(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser('id') currentAdminId: string,
  ) {
    return this.usersService.blockUser(id, currentAdminId);
  }

  @Auth(UserRole.ADMIN)
  @Patch(':id/unblock')
  @ApiOperation({ summary: 'Unblock a user account (Admin only)' })
  @ApiParam({ name: 'id', description: 'Target user UUID' })
  @ApiResponse({ status: 200, description: 'User unblocked successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin role required' })
  @ApiResponse({ status: 404, description: 'Target user not found' })
  unblockUser(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.unblockUser(id);
  }
}
