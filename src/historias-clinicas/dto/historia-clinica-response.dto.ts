import { ApiProperty } from '@nestjs/swagger';

export class HistoriaClinicaResponseDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ format: 'uuid' })
  id_mascota: string;

  @ApiProperty({ format: 'uuid' })
  id_cliente: string;

  @ApiProperty({ format: 'date-time' })
  fecha_creacion: string;

  @ApiProperty({ format: 'date-time' })
  fecha_actualizacion: string;
}

export class EntradaHistoriaClinicaResponseDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty({ format: 'uuid' })
  id_historia_clinica: string;

  @ApiProperty({ format: 'date-time' })
  fecha: string;

  @ApiProperty()
  descripcion: string;

  @ApiProperty()
  diagnostico: string;

  @ApiProperty()
  tratamiento: string;

  @ApiProperty({ type: String, nullable: true })
  notas: string | null;
}
