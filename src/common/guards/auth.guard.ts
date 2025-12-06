import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt.guard';
import { ApiKeyGuard } from '../../api-key/guards/api-key.guard';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private jwtAuthGuard: JwtAuthGuard,
    private apiKeyGuard: ApiKeyGuard,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // Try JWT authentication first
    try {
      const jwtResult = await this.jwtAuthGuard.canActivate(context);
      if (jwtResult) {
        request.authType = 'jwt';
        return true;
      }
    } catch (error) {
      // JWT failed, try API key
    }

    // Try API key authentication
    try {
      const apiKeyResult = await this.apiKeyGuard.canActivate(context);
      if (apiKeyResult) {
        request.authType = 'api_key';
        return true;
      }
    } catch (error) {
      // API key failed
    }

    return false;
  }
}
