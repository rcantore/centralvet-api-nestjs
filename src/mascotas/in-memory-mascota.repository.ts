import { Injectable } from '@nestjs/common';
import { InMemoryRepository } from '../common/persistence/in-memory.repository.js';
import { Mascota } from './mascota.entity.js';
import { MascotaRepository } from './mascota.repository.js';

@Injectable()
export class InMemoryMascotaRepository
  extends InMemoryRepository<Mascota>
  implements MascotaRepository
{
  findByClienteId(clienteId: string): Promise<Mascota[]> {
    return this.findWhere((m) => m.clienteId === clienteId);
  }
}
