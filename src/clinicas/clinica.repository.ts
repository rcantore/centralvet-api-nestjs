import { Clinica } from './clinica.entity.js';

/**
 * Contrato del repositorio de clínicas.
 *
 * ¿Por qué una clase abstracta y no una `interface`? Porque las interfaces de
 * TypeScript desaparecen al compilar: en runtime no existen, y el contenedor
 * de inyección de dependencias de Nest necesita algo concreto que usar como
 * token. Una clase abstracta sí existe en runtime y además sirve de tipo.
 *
 * Los servicios dependen de ESTA clase, nunca de la implementación en
 * memoria. Qué implementación se inyecta se decide en un único lugar:
 * `PersistenceModule`.
 */
export abstract class ClinicaRepository {
  abstract findAll(): Promise<Clinica[]>;
  abstract findById(id: string): Promise<Clinica | null>;
  abstract existsById(id: string): Promise<boolean>;
  abstract save(clinica: Clinica): Promise<Clinica>;
}
