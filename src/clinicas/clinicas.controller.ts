import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../common/dto/error-response.dto.js';
import { ClienteResponseDto } from '../clientes/dto/cliente-response.dto.js';
import { ClinicasService } from './clinicas.service.js';
import { ClinicaResponseDto } from './dto/clinica-response.dto.js';
import { CreateClinicaDto } from './dto/create-clinica.dto.js';

/**
 * El controller es una capa fina: recibe la request, delega en el servicio y
 * devuelve el resultado. No tiene lógica de negocio ni try/catch: los errores
 * los traduce el filtro global.
 *
 * - `@Controller('clinicas')` + el prefijo global 'api' => /api/clinicas
 * - `ParseUUIDPipe` valida el parámetro de ruta: si no es UUID, 400.
 * - `@Post` devuelve 201 por defecto; el resto, 200.
 */
@ApiTags('clinicas')
@Controller('clinicas')
export class ClinicasController {
  constructor(private readonly clinicasService: ClinicasService) {}

  @Get()
  @ApiOkResponse({ type: [ClinicaResponseDto] })
  findAll(): Promise<ClinicaResponseDto[]> {
    return this.clinicasService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ type: ClinicaResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ClinicaResponseDto> {
    return this.clinicasService.findById(id);
  }

  @Post()
  @ApiCreatedResponse({ type: ClinicaResponseDto })
  @ApiBadRequestResponse({ type: ErrorResponseDto })
  create(@Body() dto: CreateClinicaDto): Promise<ClinicaResponseDto> {
    return this.clinicasService.create(dto);
  }

  @Put(':id')
  @ApiOkResponse({ type: ClinicaResponseDto })
  @ApiBadRequestResponse({ type: ErrorResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateClinicaDto,
  ): Promise<ClinicaResponseDto> {
    return this.clinicasService.update(id, dto);
  }

  @Get(':id/clientes')
  @ApiOkResponse({ type: [ClienteResponseDto] })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  findClientes(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ClienteResponseDto[]> {
    return this.clinicasService.findClientes(id);
  }
}
