import { ApiProperty } from '@nestjs/swagger';

export class MascotaResponseDto {
  @ApiProperty({ format: 'uuid' })
  id: string;

  @ApiProperty()
  nombre: string;

  @ApiProperty()
  especie: string;

  @ApiProperty({ type: String, nullable: true })
  raza: string | null;

  @ApiProperty({ type: String, format: 'date', nullable: true })
  fecha_nacimiento: string | null;

  @ApiProperty({ format: 'uuid' })
  id_cliente: string;
}
