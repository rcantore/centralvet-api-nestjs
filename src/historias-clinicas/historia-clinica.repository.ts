import {
  EntradaHistoriaClinica,
  HistoriaClinica,
} from './historia-clinica.entity.js';

export abstract class HistoriaClinicaRepository {
  abstract findAll(): Promise<HistoriaClinica[]>;
  abstract findById(id: string): Promise<HistoriaClinica | null>;
  abstract findByMascotaId(mascotaId: string): Promise<HistoriaClinica | null>;
  abstract existsById(id: string): Promise<boolean>;
  abstract existsByMascotaId(mascotaId: string): Promise<boolean>;
  abstract save(historia: HistoriaClinica): Promise<HistoriaClinica>;
}

export abstract class EntradaHistoriaClinicaRepository {
  abstract findById(id: string): Promise<EntradaHistoriaClinica | null>;
  /** Devuelve las entradas sin un orden garantizado. */
  abstract findByHistoriaClinicaId(
    historiaClinicaId: string,
  ): Promise<EntradaHistoriaClinica[]>;
  abstract existsById(id: string): Promise<boolean>;
  abstract save(
    entrada: EntradaHistoriaClinica,
  ): Promise<EntradaHistoriaClinica>;
  abstract deleteById(id: string): Promise<void>;
}
