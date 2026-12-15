import {
  EntradaHistoriaClinicaResponseDto,
  HistoriaClinicaResponseDto,
} from './dto/historia-clinica-response.dto.js';
import {
  EntradaHistoriaClinica,
  HistoriaClinica,
} from './historia-clinica.entity.js';

export function toHistoriaClinicaResponse(
  historia: HistoriaClinica,
): HistoriaClinicaResponseDto {
  return {
    id: historia.id,
    id_mascota: historia.mascotaId,
    id_cliente: historia.clienteId,
    fecha_creacion: historia.fechaCreacion.toISOString(),
    fecha_actualizacion: historia.fechaActualizacion.toISOString(),
  };
}

export function toEntradaResponse(
  entrada: EntradaHistoriaClinica,
): EntradaHistoriaClinicaResponseDto {
  return {
    id: entrada.id,
    id_historia_clinica: entrada.historiaClinicaId,
    fecha: entrada.fecha.toISOString(),
    descripcion: entrada.descripcion,
    diagnostico: entrada.diagnostico,
    tratamiento: entrada.tratamiento,
    notas: entrada.notas,
  };
}
