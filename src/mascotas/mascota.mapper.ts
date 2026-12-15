import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { MascotaResponseDto } from './dto/mascota-response.dto.js';
import { Mascota } from './mascota.entity.js';

export function toMascotaResponse(mascota: Mascota): MascotaResponseDto {
  return {
    id: mascota.id,
    nombre: mascota.nombre,
    especie: mascota.especie,
    raza: mascota.raza,
    fecha_nacimiento: mascota.fechaNacimiento,
    id_cliente: mascota.clienteId,
  };
}

export function toMascota(id: string, dto: CreateMascotaDto): Mascota {
  return {
    id,
    nombre: dto.nombre,
    especie: dto.especie,
    raza: dto.raza ?? null,
    // Nos quedamos sólo con la fecha, por si llega '2021-03-15T00:00:00Z'.
    fechaNacimiento: dto.fecha_nacimiento?.slice(0, 10) ?? null,
    clienteId: dto.id_cliente,
  };
}
