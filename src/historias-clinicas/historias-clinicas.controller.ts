import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../common/dto/error-response.dto.js';
import { CreateHistoriaClinicaDto } from './dto/create-historia-clinica.dto.js';
import { HistoriaClinicaResponseDto } from './dto/historia-clinica-response.dto.js';
import { HistoriasClinicasService } from './historias-clinicas.service.js';

@ApiTags('historias-clinicas')
@Controller('historias-clinicas')
export class HistoriasClinicasController {
  constructor(private readonly historiasService: HistoriasClinicasService) {}

  @Get()
  @ApiOperation({ summary: '[Ejercicio 3] Listar historias clínicas' })
  @ApiOkResponse({ type: [HistoriaClinicaResponseDto] })
  findAll(): Promise<HistoriaClinicaResponseDto[]> {
    return this.historiasService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: '[Ejercicio 3] Obtener historia clínica' })
  @ApiOkResponse({ type: HistoriaClinicaResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<HistoriaClinicaResponseDto> {
    return this.historiasService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: '[Ejercicio 3] Crear historia clínica' })
  @ApiCreatedResponse({ type: HistoriaClinicaResponseDto })
  @ApiBadRequestResponse({ type: ErrorResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  create(
    @Body() dto: CreateHistoriaClinicaDto,
  ): Promise<HistoriaClinicaResponseDto> {
    return this.historiasService.create(dto);
  }

  // -------------------------------------------------------------------------
  // EJERCICIO 5: agregá acá las rutas de entradas.
  //
  //   GET    /api/historias-clinicas/:id/entradas                -> 200
  //   POST   /api/historias-clinicas/:id/entradas                -> 201
  //   PUT    /api/historias-clinicas/:id/entradas/:idEntrada     -> 200
  //   DELETE /api/historias-clinicas/:id/entradas/:idEntrada     -> 204
  //
  // Los métodos del servicio ya existen (findEntradas, createEntrada, ...).
  // Pistas: un @Param por cada parámetro de ruta, ambos con ParseUUIDPipe;
  // para el 204 mirá cómo lo resuelve MascotasController.delete.
  // -------------------------------------------------------------------------
}
