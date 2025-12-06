import { Module } from '@nestjs/common';
import { ProtectedController } from './protected.controller';
import { AuthModule } from '../auth/auth.module';
import { ApiKeyModule } from '../api-key/api-key.module';

@Module({
  imports: [AuthModule, ApiKeyModule],
  controllers: [ProtectedController],
})
export class ProtectedModule {}
