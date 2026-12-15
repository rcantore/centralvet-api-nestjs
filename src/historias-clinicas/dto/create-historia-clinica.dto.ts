import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class CreateHistoriaClinicaDto {
  @ApiProperty({ format: 'uuid' })
  @IsUUID('all', { message: 'El id de mascota debe ser un UUID válido' })
  id_mascota: string;

  @ApiProperty({ format: 'uuid' })
  @IsUUID('all', { message: 'El id de cliente debe ser un UUID válido' })
  id_cliente: string;
}
