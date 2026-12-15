import { Mascota } from './mascota.entity.js';

export abstract class MascotaRepository {
  abstract findAll(): Promise<Mascota[]>;
  abstract findById(id: string): Promise<Mascota | null>;
  abstract findByClienteId(clienteId: string): Promise<Mascota[]>;
  abstract existsById(id: string): Promise<boolean>;
  abstract save(mascota: Mascota): Promise<Mascota>;
  abstract deleteById(id: string): Promise<void>;
}
