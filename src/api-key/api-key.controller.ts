import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ApiKeyService } from './api-key.service';
import { CreateApiKeyDto } from './dto/create-api-key.dto';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@ApiTags('API Keys')
@ApiBearerAuth()
@Controller('keys')
@UseGuards(JwtAuthGuard) // Only JWT authenticated users can manage API keys
export class ApiKeyController {
  constructor(private readonly apiKeyService: ApiKeyService) {}

  @Post('create')
  @ApiOperation({
    summary: 'Create API key',
    description: 'Generate a new API key for service-to-service authentication',
  })
  @ApiResponse({ status: 201, description: 'API key created successfully' })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT token required',
  })
  async createApiKey(@Request() req, @Body() createApiKeyDto: CreateApiKeyDto) {
    return this.apiKeyService.createApiKey(req.user.id, createApiKeyDto);
  }

  @Get()
  @ApiOperation({
    summary: 'List API keys',
    description: 'Get all API keys belonging to the authenticated user',
  })
  @ApiResponse({ status: 200, description: 'API keys retrieved successfully' })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT token required',
  })
  async getUserApiKeys(@Request() req) {
    return this.apiKeyService.getUserApiKeys(req.user.id);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Revoke API key',
    description: 'Revoke/deactivate an API key',
  })
  @ApiResponse({ status: 200, description: 'API key revoked successfully' })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized - JWT token required',
  })
  @ApiResponse({ status: 404, description: 'API key not found' })
  async revokeApiKey(@Request() req, @Param('id') id: string) {
    return this.apiKeyService.revokeApiKey(req.user.id, id);
  }
}
