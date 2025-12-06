import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiKeyService } from '../api-key.service';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private apiKeyService: ApiKeyService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = this.extractApiKey(request);

    if (!apiKey) {
      throw new UnauthorizedException('API key missing');
    }

    const validatedKey = await this.apiKeyService.validateApiKey(apiKey);

    if (!validatedKey) {
      throw new UnauthorizedException('Wrong API key');
    }

    // Attach the validated key info to the request
    request.user = validatedKey;
    request.authType = 'api_key';

    return true;
  }

  private extractApiKey(request: any): string | null {
    // Try to get from x-api-key header first
    const apiKeyFromHeader = request.headers['x-api-key'];
    if (apiKeyFromHeader) {
      return apiKeyFromHeader;
    }

    // Try to get from query parameter as fallback
    const apiKeyFromQuery = request.query.api_key;
    if (apiKeyFromQuery) {
      return apiKeyFromQuery;
    }

    return null;
  }
}
