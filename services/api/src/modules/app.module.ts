import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { SystemController } from './system.controller';
import { SecurityCryptoService } from './security/security-crypto.service';
import { DatabaseService } from './database/database.service';
import { DatabaseHealthController } from './database/database-health.controller';

@Module({
  controllers: [HealthController, SystemController, DatabaseHealthController],
  providers: [SecurityCryptoService, DatabaseService],
  exports: [SecurityCryptoService, DatabaseService],
})
export class AppModule {}