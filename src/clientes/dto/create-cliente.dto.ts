import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ example: 'María' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @ApiProperty({ example: 'García' })
  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  apellido: string;

  @ApiPropertyOptional({ example: 'maria.garcia@email.com' })
  @IsOptional()
  @IsEmail({}, { message: 'El correo debe ser válido' })
  correo?: string;

  @ApiProperty({ example: '+54 11 5678-1234' })
  @IsString()
  @IsNotEmpty({ message: 'El teléfono es obligatorio' })
  telefono: string;

  @ApiPropertyOptional({ example: 'Calle Florida 456, CABA' })
  @IsOptional()
  @IsString()
  direccion?: string;

  // snake_case en la API, igual que en las otras implementaciones.
  @ApiProperty({ format: 'uuid' })
  @IsUUID('all', { message: 'El id de clínica debe ser un UUID válido' })
  id_clinica: string;
}
