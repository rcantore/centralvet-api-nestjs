import { Cliente } from './cliente.entity.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { ClienteResponseDto } from './dto/cliente-response.dto.js';

/** Acá el mapper sí trabaja: camelCase (dominio) <-> snake_case (API). */
export function toClienteResponse(cliente: Cliente): ClienteResponseDto {
  return {
    id: cliente.id,
    nombre: cliente.nombre,
    apellido: cliente.apellido,
    correo: cliente.correo,
    telefono: cliente.telefono,
    direccion: cliente.direccion,
    id_clinica: cliente.clinicaId,
  };
}

export function toCliente(id: string, dto: CreateClienteDto): Cliente {
  return {
    id,
    nombre: dto.nombre,
    apellido: dto.apellido,
    correo: dto.correo ?? null,
    telefono: dto.telefono,
    direccion: dto.direccion ?? null,
    clinicaId: dto.id_clinica,
  };
}
