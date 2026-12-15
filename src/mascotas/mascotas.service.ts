import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import {
  NoImplementadoError,
  RecursoNoEncontradoError,
} from '../common/errors/domain.errors.js';
import { ClienteRepository } from '../clientes/cliente.repository.js';
import { HistoriaClinicaResponseDto } from '../historias-clinicas/dto/historia-clinica-response.dto.js';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { MascotaResponseDto } from './dto/mascota-response.dto.js';
import { Mascota } from './mascota.entity.js';
import { toMascota, toMascotaResponse } from './mascota.mapper.js';
import { MascotaRepository } from './mascota.repository.js';

@Injectable()
export class MascotasService {
  constructor(
    private readonly mascotaRepository: MascotaRepository,
    private readonly clienteRepository: ClienteRepository,
  ) {}

  async findAll(idCliente?: string): Promise<MascotaResponseDto[]> {
    const mascotas = idCliente
      ? await this.mascotaRepository.findByClienteId(idCliente)
      : await this.mascotaRepository.findAll();
    return mascotas.map(toMascotaResponse);
  }

  async findById(id: string): Promise<MascotaResponseDto> {
    return toMascotaResponse(await this.getOrThrow(id));
  }

  async create(dto: CreateMascotaDto): Promise<MascotaResponseDto> {
    await this.assertClienteExiste(dto.id_cliente);
    const mascota = toMascota(randomUUID(), dto);
    return toMascotaResponse(await this.mascotaRepository.save(mascota));
  }

  /**
   * EJERCICIO 1: actualizar una mascota.
   *
   * Reglas (las mismas que ClientesService.update, miralo como guía):
   * - Si la mascota no existe -> RecursoNoEncontradoError('Mascota', id)
   * - Si el cliente del DTO no existe -> RecursoNoEncontradoError('Cliente', ...)
   * - Se conserva el id original.
   *
   * Tests: mascotas.service.spec.ts (los `it.todo`).
   *
   * Los parámetros empiezan con `_` (convención de "todavía no se usa", para
   * que el linter no se queje). Al implementar, sacales el `_`.
   */
  async update(
    _id: string,
    _dto: CreateMascotaDto,
  ): Promise<MascotaResponseDto> {
    throw new NoImplementadoError('Ejercicio 1 (MascotasService.update)');
  }

  /**
   * EJERCICIO 2: eliminar una mascota.
   *
   * - Si no existe -> RecursoNoEncontradoError('Mascota', id)
   * - El controller ya devuelve 204 No Content (mirá `@HttpCode`).
   *
   * Para pensar: ¿qué debería pasar con su historia clínica? (Ver Ejercicio 8.)
   */
  async delete(_id: string): Promise<void> {
    throw new NoImplementadoError('Ejercicio 2 (MascotasService.delete)');
  }

  /**
   * EJERCICIO 4: historia clínica de una mascota.
   *
   * Pista: no dupliques lógica. `HistoriasClinicasService.findByMascotaId`
   * (Ejercicio 3) ya resuelve esto. ¿Cómo hacés para que el controller de
   * mascotas pueda usarlo? Mirá cómo ClinicasModule usa ClientesService.
   * Ojo con las dependencias circulares entre módulos.
   */
  async findHistoriaClinica(_id: string): Promise<HistoriaClinicaResponseDto> {
    throw new NoImplementadoError(
      'Ejercicio 4 (GET /mascotas/:id/historia-clinica)',
    );
  }

  private async getOrThrow(id: string): Promise<Mascota> {
    const mascota = await this.mascotaRepository.findById(id);
    if (!mascota) {
      throw new RecursoNoEncontradoError('Mascota', id);
    }
    return mascota;
  }

  private async assertClienteExiste(idCliente: string): Promise<void> {
    if (!(await this.clienteRepository.existsById(idCliente))) {
      throw new RecursoNoEncontradoError('Cliente', idCliente);
    }
  }
}
