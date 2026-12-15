import { Injectable } from '@nestjs/common';
import { InMemoryRepository } from '../common/persistence/in-memory.repository.js';
import {
  EntradaHistoriaClinica,
  HistoriaClinica,
} from './historia-clinica.entity.js';
import {
  EntradaHistoriaClinicaRepository,
  HistoriaClinicaRepository,
} from './historia-clinica.repository.js';

@Injectable()
export class InMemoryHistoriaClinicaRepository
  extends InMemoryRepository<HistoriaClinica>
  implements HistoriaClinicaRepository
{
  async findByMascotaId(mascotaId: string): Promise<HistoriaClinica | null> {
    const [historia] = await this.findWhere((h) => h.mascotaId === mascotaId);
    return historia ?? null;
  }

  async existsByMascotaId(mascotaId: string): Promise<boolean> {
    return (await this.findByMascotaId(mascotaId)) !== null;
  }
}

@Injectable()
export class InMemoryEntradaHistoriaClinicaRepository
  extends InMemoryRepository<EntradaHistoriaClinica>
  implements EntradaHistoriaClinicaRepository
{
  findByHistoriaClinicaId(
    historiaClinicaId: string,
  ): Promise<EntradaHistoriaClinica[]> {
    return this.findWhere((e) => e.historiaClinicaId === historiaClinicaId);
  }
}
