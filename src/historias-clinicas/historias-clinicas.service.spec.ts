/**
 * EJERCICIOS 3 y 5: especificación del servicio, en forma de tests pendientes.
 *
 * Primero armá el módulo de testing (mirá `clientes.service.spec.ts`: acá vas
 * a necesitar los cuatro repositorios en memoria) y después convertí cada
 * `it.todo` en un test real. Vale escribir el test antes que el código (TDD).
 */
describe('HistoriasClinicasService', () => {
  describe('findAll / findById', () => {
    it.todo('lista todas las historias clínicas');
    it.todo('devuelve una historia por id');
    it.todo('lanza RecursoNoEncontradoError si la historia no existe');
  });

  describe('findByMascotaId', () => {
    it.todo('devuelve la historia de la mascota');
    it.todo('lanza RecursoNoEncontradoError si la mascota no existe');
    it.todo('lanza RecursoNoEncontradoError si la mascota no tiene historia');
  });

  describe('create', () => {
    it.todo('crea la historia con fecha_creacion y fecha_actualizacion');
    it.todo('lanza RecursoNoEncontradoError si la mascota no existe');
    it.todo('lanza RecursoNoEncontradoError si el cliente no existe');
    it.todo('lanza ReglaDeNegocioError si la mascota ya tiene historia');
  });

  describe('entradas (Ejercicio 5)', () => {
    it.todo('lista las entradas ordenadas por fecha descendente');
    it.todo('crea una entrada con la fecha del servidor');
    it.todo('actualiza una entrada conservando id y fecha');
    it.todo('elimina una entrada');
    it.todo('lanza RecursoNoEncontradoError si la historia no existe');
    it.todo('lanza RecursoNoEncontradoError si la entrada no existe');
  });
});
