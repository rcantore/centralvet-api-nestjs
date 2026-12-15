import { Clinica } from './clinica.entity.js';
import { CreateClinicaDto } from './dto/create-clinica.dto.js';
import { ClinicaResponseDto } from './dto/clinica-response.dto.js';

/**
 * Mapper entidad -> DTO. Son funciones puras: fáciles de leer y de testear.
 *
 * En Clínica el mapeo es casi 1 a 1, pero igual pasamos por acá: el día que
 * la entidad tenga un campo interno (p. ej. `fechaBaja`), no se filtra a la
 * API por accidente.
 */
export function toClinicaResponse(clinica: Clinica): ClinicaResponseDto {
  return {
    id: clinica.id,
    nombre: clinica.nombre,
    direccion: clinica.direccion,
    telefono: clinica.telefono,
    correo: clinica.correo,
  };
}

/**
 * DTO -> entidad. Copiamos campo por campo en vez de hacer `{ ...dto }`:
 * el spread copiaría cualquier propiedad que traiga el objeto, y además el
 * DTO es una instancia de clase (el ValidationPipe la crea con `transform`).
 */
export function toClinica(id: string, dto: CreateClinicaDto): Clinica {
  return {
    id,
    nombre: dto.nombre,
    direccion: dto.direccion,
    telefono: dto.telefono,
    correo: dto.correo,
  };
}
