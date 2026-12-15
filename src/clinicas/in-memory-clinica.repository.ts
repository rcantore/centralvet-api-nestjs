import { Injectable } from '@nestjs/common';
import { InMemoryRepository } from '../common/persistence/in-memory.repository.js';
import { Clinica } from './clinica.entity.js';
import { ClinicaRepository } from './clinica.repository.js';

/**
 * `implements` funciona también con clases abstractas: TypeScript verifica
 * que cumplamos el contrato. Todo lo necesario ya lo hereda de
 * `InMemoryRepository<Clinica>`.
 */
@Injectable()
export class InMemoryClinicaRepository
  extends InMemoryRepository<Clinica>
  implements ClinicaRepository {}
