import {
  Injectable,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateApiKeyDto } from './dto/create-api-key.dto';
import * as crypto from 'crypto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ApiKeyService {
  constructor(private databaseService: DatabaseService) {}

  async createApiKey(userId: string, createApiKeyDto: CreateApiKeyDto) {
    const { name, description, expiresAt } = createApiKeyDto;

    // Generate API key
    const apiKey = this.generateApiKey();
    const keyHash = await bcrypt.hash(apiKey, 10);

    // Save to database
    const savedKey = await this.databaseService.apiKey.create({
      data: {
        key: apiKey,
        keyHash,
        name,
        description,
        userId,
        expiresAt,
      },
    });

    return {
      id: savedKey.id,
      key: apiKey, // Only return the key once during creation
      name: savedKey.name,
      description: savedKey.description,
      expiresAt: savedKey.expiresAt,
      createdAt: savedKey.createdAt,
    };
  }

  async validateApiKey(apiKey: string) {
    // Find all active API keys
    const apiKeys = await this.databaseService.apiKey.findMany({
      where: {
        isActive: true,
      },
      include: {
        user: true,
      },
    });

    // Check each key hash
    for (const keyRecord of apiKeys) {
      const isValid = await bcrypt.compare(apiKey, keyRecord.keyHash);

      if (isValid) {
        // Check if key has expired
        if (keyRecord.expiresAt && keyRecord.expiresAt < new Date()) {
          continue; // Skip expired keys
        }

        // Update last used timestamp
        await this.databaseService.apiKey.update({
          where: { id: keyRecord.id },
          data: { lastUsedAt: new Date() },
        });

        return {
          id: keyRecord.id,
          userId: keyRecord.userId,
          user: {
            id: keyRecord.user.id,
            email: keyRecord.user.email,
            name: keyRecord.user.name,
          },
        };
      }
    }

    return null;
  }

  async getUserApiKeys(userId: string) {
    return this.databaseService.apiKey.findMany({
      where: { userId },
      select: {
        id: true,
        name: true,
        description: true,
        isActive: true,
        expiresAt: true,
        createdAt: true,
        lastUsedAt: true,
        updatedAt: true,
        // Don't include the actual key or keyHash in the list
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async revokeApiKey(userId: string, apiKeyId: string) {
    const apiKey = await this.databaseService.apiKey.findFirst({
      where: {
        id: apiKeyId,
        userId,
      },
    });

    if (!apiKey) {
      throw new NotFoundException('API key not found');
    }

    await this.databaseService.apiKey.update({
      where: { id: apiKeyId },
      data: { isActive: false },
    });

    return { message: 'API key revoked successfully' };
  }

  private generateApiKey(): string {
    const prefix = 'ak_';
    const randomBytes = crypto.randomBytes(32).toString('hex');
    return `${prefix}${randomBytes}`;
  }
}
