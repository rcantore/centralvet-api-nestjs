/**
 * Entidad de dominio. Es un tipo plano de TypeScript: no tiene decoradores
 * de NestJS, ni de Swagger, ni de validación. Eso vive en los DTOs.
 *
 * Convención del proyecto: el dominio usa camelCase; la API expone
 * snake_case (como las otras implementaciones). La traducción la hace
 * el mapper (`clinica.mapper.ts`).
 */
export interface Clinica {
  id: string;
  nombre: string;
  direccion: string;
  telefono: string;
  correo: string;
}
