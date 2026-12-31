import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { SystemController } from './system.controller';
import { SecurityCryptoService } from './security/security-crypto.service';

@Module({
  controllers: [HealthController, SystemController],
  providers: [SecurityCryptoService],
  exports: [SecurityCryptoService],
})
export class AppModule {}
