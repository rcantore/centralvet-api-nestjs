import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { RecursoNoEncontradoError } from '../common/errors/domain.errors.js';
import { ClinicaRepository } from '../clinicas/clinica.repository.js';
import { Cliente } from './cliente.entity.js';
import { toCliente, toClienteResponse } from './cliente.mapper.js';
import { ClienteRepository } from './cliente.repository.js';
import { ClienteResponseDto } from './dto/cliente-response.dto.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';

@Injectable()
export class ClientesService {
  constructor(
    private readonly clienteRepository: ClienteRepository,
    private readonly clinicaRepository: ClinicaRepository,
  ) {}

  async findAll(idClinica?: string): Promise<ClienteResponseDto[]> {
    const clientes = idClinica
      ? await this.clienteRepository.findByClinicaId(idClinica)
      : await this.clienteRepository.findAll();
    return clientes.map(toClienteResponse);
  }

  async findById(id: string): Promise<ClienteResponseDto> {
    return toClienteResponse(await this.getOrThrow(id));
  }

  async create(dto: CreateClienteDto): Promise<ClienteResponseDto> {
    await this.assertClinicaExiste(dto.id_clinica);
    const cliente = toCliente(randomUUID(), dto);
    return toClienteResponse(await this.clienteRepository.save(cliente));
  }

  async update(id: string, dto: CreateClienteDto): Promise<ClienteResponseDto> {
    const existente = await this.getOrThrow(id);
    await this.assertClinicaExiste(dto.id_clinica);
    const actualizado = toCliente(existente.id, dto);
    return toClienteResponse(await this.clienteRepository.save(actualizado));
  }

  private async getOrThrow(id: string): Promise<Cliente> {
    const cliente = await this.clienteRepository.findById(id);
    if (!cliente) {
      throw new RecursoNoEncontradoError('Cliente', id);
    }
    return cliente;
  }

  private async assertClinicaExiste(idClinica: string): Promise<void> {
    if (!(await this.clinicaRepository.existsById(idClinica))) {
      throw new RecursoNoEncontradoError('Clínica', idClinica);
    }
  }
}
