import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

/**
 * DTO de entrada para crear y actualizar clínicas.
 *
 * - Los decoradores de `class-validator` los evalúa el ValidationPipe global
 *   (ver `common/validation.pipe.ts`). Si alguno falla, el controller ni se
 *   entera: la request se corta con un 400.
 * - `@ApiProperty` alimenta la documentación de Swagger.
 *
 * Equivalente en Spring: un `record` con `@NotBlank`, `@Email`, etc.
 */
export class CreateClinicaDto {
  @ApiProperty({ example: 'CentralVet Buenos Aires' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string;

  @ApiProperty({ example: 'Av. Corrientes 1234, CABA' })
  @IsString()
  @IsNotEmpty({ message: 'La dirección es obligatoria' })
  direccion: string;

  @ApiProperty({ example: '+54 11 4567-8901' })
  @IsString()
  @IsNotEmpty({ message: 'El teléfono es obligatorio' })
  telefono: string;

  @ApiProperty({ example: 'buenosaires@centralvet.com' })
  @IsEmail({}, { message: 'El correo debe ser válido' })
  correo: string;
}
