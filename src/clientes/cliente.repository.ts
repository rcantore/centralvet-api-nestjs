import { Cliente } from './cliente.entity.js';

export abstract class ClienteRepository {
  abstract findAll(): Promise<Cliente[]>;
  abstract findById(id: string): Promise<Cliente | null>;
  abstract findByClinicaId(clinicaId: string): Promise<Cliente[]>;
  abstract existsById(id: string): Promise<boolean>;
  abstract save(cliente: Cliente): Promise<Cliente>;
}
