import { ApiProperty } from '@nestjs/swagger';

/** DTO de salida: lo que efectivamente ve el cliente de la API. */
export class ClinicaResponseDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  nombre: string;

  @ApiProperty()
  direccion: string;

  @ApiProperty()
  telefono: string;

  @ApiProperty()
  correo: string;
}
