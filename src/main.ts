import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { setupApp, setupSwagger } from './setup-app.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  setupApp(app);
  setupSwagger(app);

  const port = Number(process.env.PORT ?? 8000);
  await app.listen(port);

  const logger = new Logger('Bootstrap');
  logger.log(`CentralVet API escuchando en http://localhost:${port}/api`);
  logger.log(`Swagger UI en http://localhost:${port}/swagger`);
}
await bootstrap();
