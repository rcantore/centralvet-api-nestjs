import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { RecursoNoEncontradoError } from '../common/errors/domain.errors.js';
import { ClienteResponseDto } from '../clientes/dto/cliente-response.dto.js';
import { ClientesService } from '../clientes/clientes.service.js';
import { Clinica } from './clinica.entity.js';
import { toClinica, toClinicaResponse } from './clinica.mapper.js';
import { ClinicaRepository } from './clinica.repository.js';
import { CreateClinicaDto } from './dto/create-clinica.dto.js';
import { ClinicaResponseDto } from './dto/clinica-response.dto.js';

/**
 * Lógica de negocio de clínicas.
 *
 * `@Injectable()` registra la clase en el contenedor de DI. Nest lee los
 * tipos de los parámetros del constructor (gracias a `emitDecoratorMetadata`
 * en tsconfig.json) y le pasa las instancias que correspondan.
 */
@Injectable()
export class ClinicasService {
  constructor(
    private readonly clinicaRepository: ClinicaRepository,
    private readonly clientesService: ClientesService,
  ) {}

  async findAll(): Promise<ClinicaResponseDto[]> {
    const clinicas = await this.clinicaRepository.findAll();
    return clinicas.map(toClinicaResponse);
  }

  async findById(id: string): Promise<ClinicaResponseDto> {
    return toClinicaResponse(await this.getOrThrow(id));
  }

  async create(dto: CreateClinicaDto): Promise<ClinicaResponseDto> {
    const clinica = toClinica(randomUUID(), dto);
    return toClinicaResponse(await this.clinicaRepository.save(clinica));
  }

  async update(id: string, dto: CreateClinicaDto): Promise<ClinicaResponseDto> {
    const existente = await this.getOrThrow(id);
    const actualizada = toClinica(existente.id, dto);
    return toClinicaResponse(await this.clinicaRepository.save(actualizada));
  }

  async findClientes(id: string): Promise<ClienteResponseDto[]> {
    if (!(await this.clinicaRepository.existsById(id))) {
      throw new RecursoNoEncontradoError('Clínica', id);
    }
    return this.clientesService.findAll(id);
  }

  private async getOrThrow(id: string): Promise<Clinica> {
    const clinica = await this.clinicaRepository.findById(id);
    if (!clinica) {
      throw new RecursoNoEncontradoError('Clínica', id);
    }
    return clinica;
  }
}
