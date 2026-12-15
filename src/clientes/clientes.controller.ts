import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { ErrorResponseDto } from '../common/dto/error-response.dto.js';
import { ClientesService } from './clientes.service.js';
import { ClienteResponseDto } from './dto/cliente-response.dto.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';

@ApiTags('clientes')
@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Get()
  @ApiQuery({ name: 'id_clinica', required: false, format: 'uuid' })
  @ApiOkResponse({ type: [ClienteResponseDto] })
  findAll(
    @Query('id_clinica', new ParseUUIDPipe({ optional: true }))
    idClinica?: string,
  ): Promise<ClienteResponseDto[]> {
    return this.clientesService.findAll(idClinica);
  }

  @Get(':id')
  @ApiOkResponse({ type: ClienteResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<ClienteResponseDto> {
    return this.clientesService.findById(id);
  }

  @Post()
  @ApiCreatedResponse({ type: ClienteResponseDto })
  @ApiBadRequestResponse({ type: ErrorResponseDto })
  @ApiNotFoundResponse({
    type: ErrorResponseDto,
    description: 'La clínica no existe',
  })
  create(@Body() dto: CreateClienteDto): Promise<ClienteResponseDto> {
    return this.clientesService.create(dto);
  }

  @Put(':id')
  @ApiOkResponse({ type: ClienteResponseDto })
  @ApiBadRequestResponse({ type: ErrorResponseDto })
  @ApiNotFoundResponse({ type: ErrorResponseDto })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateClienteDto,
  ): Promise<ClienteResponseDto> {
    return this.clientesService.update(id, dto);
  }
}
