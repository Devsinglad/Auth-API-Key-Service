import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { ApiKeyModule } from './api-key/api-key.module';
import { ProtectedModule } from './protected/protected.module';

@Module({
  imports: [DatabaseModule, AuthModule, ApiKeyModule, ProtectedModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
