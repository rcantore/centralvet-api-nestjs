/**
 * Repositorio genérico en memoria, base de todos los repositorios concretos.
 *
 * `T extends { id: string }` es una restricción de genéricos: este código
 * funciona para cualquier entidad, siempre que tenga un `id`.
 *
 * Los métodos son `async` aunque un Map sea sincrónico. Es a propósito: así la
 * firma ya es la misma que tendrá un repositorio contra una base de datos real
 * (ver Ejercicio 7) y los servicios no van a tener que cambiar.
 *
 * Se guardan y se devuelven copias (`structuredClone`) para que nadie pueda
 * modificar el "almacenamiento" por referencia sin pasar por `save()`.
 */
export abstract class InMemoryRepository<T extends { id: string }> {
  protected readonly items = new Map<string, T>();

  async findAll(): Promise<T[]> {
    return [...this.items.values()].map((item) => structuredClone(item));
  }

  async findById(id: string): Promise<T | null> {
    const item = this.items.get(id);
    return item ? structuredClone(item) : null;
  }

  async existsById(id: string): Promise<boolean> {
    return this.items.has(id);
  }

  async save(item: T): Promise<T> {
    this.items.set(item.id, structuredClone(item));
    return structuredClone(item);
  }

  async deleteById(id: string): Promise<void> {
    this.items.delete(id);
  }

  /** Helper para los métodos de búsqueda de las subclases. */
  protected async findWhere(predicate: (item: T) => boolean): Promise<T[]> {
    return [...this.items.values()]
      .filter(predicate)
      .map((item) => structuredClone(item));
  }
}
