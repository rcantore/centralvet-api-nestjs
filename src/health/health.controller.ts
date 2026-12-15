import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('health')
@Controller('health')
export class HealthController {
  @Get()
  @ApiOkResponse({ description: 'El servicio está levantado' })
  check() {
    return {
      status: 'ok',
      message: 'CentralVet API (NestJS) is running',
      version: '0.1.0',
    };
  }
}
