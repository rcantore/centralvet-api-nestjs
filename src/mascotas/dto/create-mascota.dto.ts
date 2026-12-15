import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateMascotaDto {
  @ApiProperty({ example: 'Luna' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @ApiProperty({ example: 'Perro' })
  @IsString()
  @IsNotEmpty({ message: 'La especie es obligatoria' })
  especie: string;

  @ApiPropertyOptional({ example: 'Labrador' })
  @IsOptional()
  @IsString()
  raza?: string;

  @ApiPropertyOptional({ format: 'date', example: '2021-03-15' })
  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha de nacimiento debe tener formato YYYY-MM-DD' },
  )
  fecha_nacimiento?: string;

  @ApiProperty({ format: 'uuid' })
  @IsUUID('all', { message: 'El id de cliente debe ser un UUID válido' })
  id_cliente: string;
}
