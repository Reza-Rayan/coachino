import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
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
import { SubscriptionsService } from './subscriptions.service';
import { RequestSubscriptionDto } from './dto/request-subscription.dto';
import { ReviewSubscriptionDto } from './dto/review-subscription.dto';
import { GetSubscriptionsQueryDto } from './dto/get-subscriptions-query.dto';
import { Auth, CurrentUser } from '../common/decorators/auth.decorator';
import { UserRole } from '../common/enums';

@ApiTags('Subscriptions')
@ApiBearerAuth('access-token')
@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptionsService: SubscriptionsService) {}

  // ===========================================================================
  // 1. Coach Endpoints
  // ===========================================================================

  @Auth(UserRole.COACH)
  @Throttle({ default: { limit: 5, ttl: 120000 } })
  @Post('request')
  @ApiOperation({
    summary: 'Request a plan subscription with payment receipt (Coach only)',
    description:
      'Upload payment receipt first via POST /uploads?folder=receipts and pass receiptUrl for paid plans.',
  })
  @ApiResponse({
    status: 201,
    description: 'Subscription request submitted or free plan activated',
  })
  @ApiResponse({
    status: 400,
    description: 'Inactive plan or missing receipt for paid plan',
  })
  @ApiResponse({
    status: 409,
    description: 'Coach already has a pending subscription request',
  })
  requestSubscription(
    @CurrentUser('id') coachId: string,
    @Body() dto: RequestSubscriptionDto,
  ) {
    return this.subscriptionsService.requestSubscription(coachId, dto);
  }

  @Auth(UserRole.COACH)
  @Get('my')
  @ApiOperation({
    summary:
      'Get current active client capacity and subscription history (Coach only)',
  })
  @ApiResponse({
    status: 200,
    description: 'Coach active capacity and subscription history retrieved',
  })
  getMySubscriptions(@CurrentUser('id') coachId: string) {
    return this.subscriptionsService.getMySubscriptions(coachId);
  }

  // ===========================================================================
  // 2. Admin Endpoints
  // ===========================================================================

  @Auth(UserRole.ADMIN)
  @Get('admin')
  @ApiOperation({
    summary: 'Get paginated list of all subscription requests (Admin only)',
  })
  @ApiResponse({
    status: 200,
    description: 'Subscriptions list retrieved successfully',
  })
  findAllForAdmin(@Query() query: GetSubscriptionsQueryDto) {
    return this.subscriptionsService.findAllForAdmin(query);
  }

  @Auth(UserRole.ADMIN)
  @Patch('admin/:id/review')
  @ApiOperation({
    summary: 'Approve or reject a pending coach subscription (Admin only)',
  })
  @ApiParam({ name: 'id', description: 'Subscription UUID' })
  @ApiResponse({
    status: 200,
    description: 'Subscription reviewed and updated successfully',
  })
  @ApiResponse({
    status: 400,
    description: 'Already reviewed or missing rejection reason',
  })
  @ApiResponse({ status: 404, description: 'Subscription not found' })
  reviewSubscription(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser('id') adminId: string,
    @Body() dto: ReviewSubscriptionDto,
  ) {
    return this.subscriptionsService.reviewSubscription(id, adminId, dto);
  }
}
