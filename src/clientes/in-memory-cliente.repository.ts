import { Injectable } from '@nestjs/common';
import { InMemoryRepository } from '../common/persistence/in-memory.repository.js';
import { Cliente } from './cliente.entity.js';
import { ClienteRepository } from './cliente.repository.js';

@Injectable()
export class InMemoryClienteRepository
  extends InMemoryRepository<Cliente>
  implements ClienteRepository
{
  findByClinicaId(clinicaId: string): Promise<Cliente[]> {
    return this.findWhere((c) => c.clinicaId === clinicaId);
  }
}
