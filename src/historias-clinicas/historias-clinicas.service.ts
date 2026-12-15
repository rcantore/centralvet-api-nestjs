import { Injectable } from '@nestjs/common';
import { NoImplementadoError } from '../common/errors/domain.errors.js';
import { ClienteRepository } from '../clientes/cliente.repository.js';
import { MascotaRepository } from '../mascotas/mascota.repository.js';
import { CreateEntradaHistoriaClinicaDto } from './dto/create-entrada-historia-clinica.dto.js';
import { CreateHistoriaClinicaDto } from './dto/create-historia-clinica.dto.js';
import {
  EntradaHistoriaClinicaResponseDto,
  HistoriaClinicaResponseDto,
} from './dto/historia-clinica-response.dto.js';
import {
  EntradaHistoriaClinicaRepository,
  HistoriaClinicaRepository,
} from './historia-clinica.repository.js';

/**
 * EJERCICIOS 3 y 5: este servicio está sin implementar.
 *
 * Tenés todo lo necesario ya inyectado en el constructor, más los mappers en
 * `historia-clinica.mapper.ts`. Usá ClinicasService y ClientesService como
 * referencia. Las reglas de negocio de cada método están en su comentario y
 * los tests esperados en `historias-clinicas.service.spec.ts`.
 *
 * Los parámetros empiezan con `_` (convención de "todavía no se usa", para que
 * el linter no se queje). Al implementar cada método, sacales el `_`.
 */
// Los repositorios todavía no se usan: borrá esta línea al resolver el ejercicio.
// oxlint-disable no-unused-private-class-members
@Injectable()
export class HistoriasClinicasService {
  constructor(
    private readonly historiaRepository: HistoriaClinicaRepository,
    private readonly entradaRepository: EntradaHistoriaClinicaRepository,
    private readonly mascotaRepository: MascotaRepository,
    private readonly clienteRepository: ClienteRepository,
  ) {}

  // ---------------------------------------------------------------------
  // EJERCICIO 3: historias clínicas
  // ---------------------------------------------------------------------

  /** Lista todas las historias clínicas. */
  async findAll(): Promise<HistoriaClinicaResponseDto[]> {
    throw new NoImplementadoError(
      'Ejercicio 3 (HistoriasClinicasService.findAll)',
    );
  }

  /** Si no existe -> RecursoNoEncontradoError('Historia clínica', id). */
  async findById(_id: string): Promise<HistoriaClinicaResponseDto> {
    throw new NoImplementadoError(
      'Ejercicio 3 (HistoriasClinicasService.findById)',
    );
  }

  /**
   * - Si la mascota no existe -> RecursoNoEncontradoError('Mascota', mascotaId)
   * - Si la mascota no tiene historia -> RecursoNoEncontradoError('Historia clínica para mascota', mascotaId)
   */
  async findByMascotaId(
    _mascotaId: string,
  ): Promise<HistoriaClinicaResponseDto> {
    throw new NoImplementadoError(
      'Ejercicio 3 (HistoriasClinicasService.findByMascotaId)',
    );
  }

  /**
   * - La mascota debe existir   -> si no, RecursoNoEncontradoError('Mascota', ...)
   * - El cliente debe existir   -> si no, RecursoNoEncontradoError('Cliente', ...)
   * - Una mascota tiene UNA sola historia -> si ya tiene, ReglaDeNegocioError('La mascota ya tiene una historia clínica')
   * - fechaCreacion y fechaActualizacion = ahora
   */
  async create(
    _dto: CreateHistoriaClinicaDto,
  ): Promise<HistoriaClinicaResponseDto> {
    throw new NoImplementadoError(
      'Ejercicio 3 (HistoriasClinicasService.create)',
    );
  }

  // ---------------------------------------------------------------------
  // EJERCICIO 5: entradas de la historia clínica
  // En todos los casos, si la historia no existe -> RecursoNoEncontradoError('Historia clínica', id)
  // ---------------------------------------------------------------------

  /** Ordenadas por fecha, de la más reciente a la más antigua. */
  async findEntradas(
    _historiaId: string,
  ): Promise<EntradaHistoriaClinicaResponseDto[]> {
    throw new NoImplementadoError(
      'Ejercicio 5 (HistoriasClinicasService.findEntradas)',
    );
  }

  /**
   * - La fecha de la entrada la pone el servidor (ahora), no el cliente.
   * - Para pensar: ¿habría que actualizar `fechaActualizacion` de la historia?
   */
  async createEntrada(
    _historiaId: string,
    _dto: CreateEntradaHistoriaClinicaDto,
  ): Promise<EntradaHistoriaClinicaResponseDto> {
    throw new NoImplementadoError(
      'Ejercicio 5 (HistoriasClinicasService.createEntrada)',
    );
  }

  /**
   * - Si la entrada no existe -> RecursoNoEncontradoError('Entrada de historia clínica', entradaId)
   * - Se conservan el id y la fecha originales.
   * - Bonus: ¿qué pasa si la entrada existe pero pertenece a OTRA historia?
   */
  async updateEntrada(
    _historiaId: string,
    _entradaId: string,
    _dto: CreateEntradaHistoriaClinicaDto,
  ): Promise<EntradaHistoriaClinicaResponseDto> {
    throw new NoImplementadoError(
      'Ejercicio 5 (HistoriasClinicasService.updateEntrada)',
    );
  }

  /** Mismas reglas que updateEntrada. */
  async deleteEntrada(_historiaId: string, _entradaId: string): Promise<void> {
    throw new NoImplementadoError(
      'Ejercicio 5 (HistoriasClinicasService.deleteEntrada)',
    );
  }
}
