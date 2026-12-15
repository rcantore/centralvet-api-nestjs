import { ApiProperty } from '@nestjs/swagger';

export class ClienteResponseDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  nombre: string;

  @ApiProperty()
  apellido: string;

  @ApiProperty({ type: String, nullable: true })
  correo: string | null;

  @ApiProperty()
  telefono: string;

  @ApiProperty({ type: String, nullable: true })
  direccion: string | null;

  @ApiProperty({ format: 'uuid' })
  id_clinica: string;
}
