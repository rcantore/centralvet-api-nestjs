import {
  BadRequestException,
  ValidationError,
  ValidationPipe,
} from '@nestjs/common';

/**
 * ValidationPipe global.
 *
 * - `whitelist`: descarta propiedades que no estén declaradas en el DTO.
 * - `forbidNonWhitelisted`: y además devuelve 400 si llegan.
 * - `transform`: convierte el JSON plano en una instancia de la clase DTO.
 * - `stopAtFirstError`: por cada campo, corta en la primera validación que falla.
 * - `exceptionFactory`: arma la lista de errores con el formato
 *   "campo: mensaje", igual que las otras implementaciones de CentralVet.
 */
export function createValidationPipe(): ValidationPipe {
  return new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    stopAtFirstError: true, // un solo mensaje por campo
    exceptionFactory: (validationErrors: ValidationError[]) =>
      new BadRequestException({
        message: 'Error de validación',
        errors: validationErrors.flatMap((e) =>
          Object.values(e.constraints ?? {}).map(
            (msg) => `${e.property}: ${msg}`,
          ),
        ),
      }),
  });
}
