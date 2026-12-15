import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { DomainExceptionFilter } from './common/filters/domain-exception.filter.js';
import { createValidationPipe } from './common/validation.pipe.js';

/**
 * Configuración global de la app. Vive en una función aparte para que
 * `main.ts` y los tests e2e usen exactamente la misma configuración.
 * (Un error clásico: los tests pasan porque no tienen el ValidationPipe...)
 */
export function setupApp(app: INestApplication): void {
  app.setGlobalPrefix('api');
  app.useGlobalPipes(createValidationPipe());
  app.useGlobalFilters(new DomainExceptionFilter());
  app.enableCors({
    origin: (process.env.CORS_ORIGINS ?? 'http://localhost:3000').split(','),
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true,
  });
}

export function setupSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle('CentralVet API')
    .setDescription(
      'API REST para la gestión de clínicas veterinarias (NestJS)',
    )
    .setVersion('0.1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document, {
    jsonDocumentUrl: 'api-docs',
  });
}
