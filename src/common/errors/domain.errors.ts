/**
 * Errores de dominio.
 *
 * Los servicios NO lanzan excepciones HTTP (NotFoundException, etc.): lanzan
 * estos errores, que no saben nada de HTTP ni de NestJS. Quien decide qué
 * código de estado devolver es el filtro global (`DomainExceptionFilter`).
 *
 * Ventaja: la lógica de negocio queda desacoplada del transporte. Si mañana
 * exponés los mismos servicios por GraphQL, una cola o un CLI, no cambian.
 */
export abstract class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

/** El recurso pedido no existe. Se traduce a 404. */
export class RecursoNoEncontradoError extends DomainError {
  constructor(recurso: string, id: string) {
    super(`${recurso} con id '${id}' no encontrado`);
  }
}

/** Se violó una regla de negocio. Se traduce a 400. */
export class ReglaDeNegocioError extends DomainError {}

/**
 * Marca una parte del código que todavía es un ejercicio pendiente.
 * Se traduce a 501 Not Implemented. Ver EJERCICIOS.md.
 */
export class NoImplementadoError extends DomainError {
  constructor(ejercicio: string) {
    super(`Pendiente de implementar: ${ejercicio}. Ver EJERCICIOS.md`);
  }
}
