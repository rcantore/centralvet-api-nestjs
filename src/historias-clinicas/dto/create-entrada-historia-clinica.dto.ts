import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

/** Se usa tanto para crear (POST) como para actualizar (PUT) una entrada. */
export class CreateEntradaHistoriaClinicaDto {
  @ApiProperty({ example: 'Consulta de rutina anual' })
  @IsString()
  @IsNotEmpty({ message: 'La descripción es obligatoria' })
  descripcion: string;

  @ApiProperty({ example: 'Estado de salud general bueno' })
  @IsString()
  @IsNotEmpty({ message: 'El diagnóstico es obligatorio' })
  diagnostico: string;

  @ApiProperty({ example: 'Vacunación antirrábica aplicada' })
  @IsString()
  @IsNotEmpty({ message: 'El tratamiento es obligatorio' })
  tratamiento: string;

  @ApiPropertyOptional({ example: 'Próximo control en 6 meses' })
  @IsOptional()
  @IsString()
  notas?: string;
}
