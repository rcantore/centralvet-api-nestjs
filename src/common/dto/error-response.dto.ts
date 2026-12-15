import { ApiProperty } from '@nestjs/swagger';

/**
 * Formato de error común a todas las implementaciones de CentralVet
 * (Spring Boot, Go, Rust y esta). Que el front no tenga que saber
 * en qué lenguaje está escrito el backend.
 */
export class ErrorResponseDto {
  @ApiProperty({ example: 404 })
  status: number;

  @ApiProperty({ example: "Clínica con id '...' no encontrado" })
  message: string;

  @ApiProperty({ type: [String], example: [] })
  errors: string[];

  @ApiProperty({ example: '2026-01-01T12:00:00.000Z' })
  timestamp: string;
}
