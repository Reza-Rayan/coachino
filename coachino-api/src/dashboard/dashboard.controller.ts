import { Controller, Get } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { Auth, CurrentUser } from '../common/decorators/auth.decorator';
import { UserRole } from '../common/enums';

@ApiTags('Dashboard')
@ApiBearerAuth('access-token')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Auth(UserRole.COACH)
  @Get('coach')
  @ApiOperation({
    summary:
      'Get aggregated overview stats, capacity, expiring clients, and recent logs (Coach only)',
  })
  @ApiResponse({ status: 200, description: 'Coach dashboard retrieved' })
  getCoachDashboard(@CurrentUser('id') coachId: string) {
    return this.dashboardService.getCoachDashboard(coachId);
  }

  @Auth(UserRole.ADMIN)
  @Get('admin')
  @ApiOperation({
    summary:
      'Get platform-wide users, revenue, and pending subscriptions overview (Admin only)',
  })
  @ApiResponse({ status: 200, description: 'Admin dashboard retrieved' })
  getAdminDashboard() {
    return this.dashboardService.getAdminDashboard();
  }

  @Auth()
  @Get('client')
  @ApiOperation({
    summary:
      'Get client active coaches, programs count, and adherence/weight summary',
  })
  @ApiResponse({ status: 200, description: 'Client dashboard retrieved' })
  getClientDashboard(@CurrentUser('id') clientId: string) {
    return this.dashboardService.getClientDashboard(clientId);
  }
}
