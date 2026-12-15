import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../common/dto/error-response.dto.js';
import { HistoriaClinicaResponseDto } from '../historias-clinicas/dto/historia-clinica-response.dto.js';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { MascotaResponseDto } from './dto/mascota-response.dto.js';
import { MascotasService } from './mascotas.service.js';

@ApiTags('mascotas')
@Controller('mascotas')
export class MascotasController {
  constructor(private readonly mascotasService: MascotasService) {}

  @Get()
  @ApiQuery({ name: 'id_cliente', required: false, format: 'uuid' })
  @ApiOkResponse({ type: [MascotaResponseDto] })
  findAll(
    @Query('id_cliente', new ParseUUIDPipe({ optional: true }))
    idCliente?: string,
  ): Promise<MascotaResponseDto[]> {
    return this.mascotasService.findAll(idCliente);
  }

  @Get(':id')
  @ApiOkResponse({ type: MascotaResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<MascotaResponseDto> {
    return this.mascotasService.findById(id);
  }

  @Post()
  @ApiCreatedResponse({ type: MascotaResponseDto })
  @ApiBadRequestResponse({ type: ErrorResponseDto })
  @ApiNotFoundResponse({
    type: ErrorResponseDto,
    description: 'El cliente no existe',
  })
  create(@Body() dto: CreateMascotaDto): Promise<MascotaResponseDto> {
    return this.mascotasService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: '[Ejercicio 1] Actualizar mascota' })
  @ApiOkResponse({ type: MascotaResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateMascotaDto,
  ): Promise<MascotaResponseDto> {
    return this.mascotasService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '[Ejercicio 2] Eliminar mascota' })
  @ApiNoContentResponse()
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.mascotasService.delete(id);
  }

  @Get(':id/historia-clinica')
  @ApiOperation({ summary: '[Ejercicio 4] Historia clínica de la mascota' })
  @ApiOkResponse({ type: HistoriaClinicaResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  findHistoriaClinica(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<HistoriaClinicaResponseDto> {
    return this.mascotasService.findHistoriaClinica(id);
  }
}
