import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { Response } from 'express';
import {
  NoImplementadoError,
  RecursoNoEncontradoError,
  ReglaDeNegocioError,
} from '../errors/domain.errors.js';
import { ErrorResponseDto } from '../dto/error-response.dto.js';

/**
 * Filtro global de excepciones: traduce cualquier error a `ErrorResponseDto`.
 *
 * `@Catch()` sin argumentos atrapa TODO. Es el equivalente al
 * `@RestControllerAdvice` de Spring.
 */
@Catch()
export class DomainExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(DomainExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const { status, message, errors } = this.toError(exception);

    const body: ErrorResponseDto = {
      status,
      message,
      errors,
      timestamp: new Date().toISOString(),
    };
    response.status(status).json(body);
  }

  private toError(exception: unknown): {
    status: number;
    message: string;
    errors: string[];
  } {
    // 1. Errores de dominio, lanzados por los servicios.
    if (exception instanceof RecursoNoEncontradoError) {
      return {
        status: HttpStatus.NOT_FOUND,
        message: exception.message,
        errors: [],
      };
    }
    if (exception instanceof ReglaDeNegocioError) {
      return {
        status: HttpStatus.BAD_REQUEST,
        message: exception.message,
        errors: [],
      };
    }
    if (exception instanceof NoImplementadoError) {
      return {
        status: HttpStatus.NOT_IMPLEMENTED,
        message: exception.message,
        errors: [],
      };
    }

    // 2. Excepciones HTTP de Nest (validación, pipes, rutas inexistentes...).
    if (exception instanceof HttpException) {
      return {
        status: exception.getStatus(),
        ...this.fromHttpException(exception),
      };
    }

    // 3. Cualquier otra cosa es un bug: se loguea y no se filtran detalles.
    this.logger.error(
      exception instanceof Error ? exception.stack : String(exception),
    );
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Error interno del servidor',
      errors: [],
    };
  }

  private fromHttpException(exception: HttpException): {
    message: string;
    errors: string[];
  } {
    const res = exception.getResponse();
    if (typeof res === 'string') {
      return { message: res, errors: [] };
    }
    const { message, errors } = res as { message?: unknown; errors?: unknown };
    const texto = typeof message === 'string' ? message : exception.message;
    if (Array.isArray(errors)) {
      return { message: texto, errors: errors.map(String) };
    }
    // Nest pone a veces un array en `message` (p. ej. ValidationPipe por defecto).
    if (Array.isArray(message)) {
      return { message: exception.message, errors: message.map(String) };
    }
    return { message: texto, errors: [] };
  }
}
