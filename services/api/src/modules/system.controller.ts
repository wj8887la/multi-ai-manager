import { Controller, Get } from '@nestjs/common';

@Controller('system')
export class SystemController {
  @Get('version')
  getVersion() {
    return {
      name: 'Multi AI Manager',
      version: '0.1.0',
      phase: 1,
      status: 'foundation',
    };
  }
}
