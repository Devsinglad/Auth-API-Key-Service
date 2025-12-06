import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiSecurity,
} from '@nestjs/swagger';
import { AuthGuard } from '../common/guards/auth.guard';
import { ApiKeyGuard } from '../api-key/guards/api-key.guard';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@ApiTags('Protected Routes')
@Controller('protected')
export class ProtectedController {
  @Get('user-only')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'User-only endpoint',
    description: 'Protected endpoint accessible only with JWT token',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully accessed user-only endpoint',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT token required',
  })
  getUserOnly(@Request() req) {
    return {
      message: 'This endpoint is only accessible with JWT token',
      user: req.user,
      authType: 'jwt',
    };
  }

  @Get('service-only')
  @UseGuards(ApiKeyGuard)
  @ApiSecurity('api_key', ['x-api-key'])
  @ApiOperation({
    summary: 'Service-only endpoint',
    description: 'Protected endpoint accessible only with API key',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully accessed service-only endpoint',
  })
  @ApiResponse({ status: 401, description: 'Unauthorized - API key required' })
  getServiceOnly(@Request() req) {
    return {
      message: 'This endpoint is only accessible with API key',
      user: req.user,
      authType: 'api_key',
    };
  }

  @Get('both')
  @UseGuards(AuthGuard)
  @ApiOperation({
    summary: 'Flexible auth endpoint',
    description:
      'Protected endpoint accessible with either JWT token or API key',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully accessed flexible auth endpoint',
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT token or API key required',
  })
  getBoth(@Request() req) {
    return {
      message: 'This endpoint is accessible with either JWT token or API key',
      user: req.user,
      authType: req.authType,
    };
  }
}
