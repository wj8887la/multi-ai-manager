import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from './database.service';

@Controller('health')
export class DatabaseHealthController {
  constructor(private readonly database: DatabaseService) {}

  @Get('database')
  async getDatabaseHealth() {
    const result = await this.database.ping();
    return { service: 'postgresql', ...result, timestamp: new Date().toISOString() };
  }
}