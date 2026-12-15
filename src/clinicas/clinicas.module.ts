import { Module } from '@nestjs/common';
import { ClientesModule } from '../clientes/clientes.module.js';
import { ClinicasController } from './clinicas.controller.js';
import { ClinicasService } from './clinicas.service.js';

/**
 * Un módulo agrupa controllers y providers de una misma funcionalidad.
 *
 * No declaramos `ClinicaRepository` acá: los repositorios los registra
 * `PersistenceModule` (global). Sí importamos `ClientesModule` porque
 * necesitamos `ClientesService` para GET /clinicas/:id/clientes, y
 * `ClientesModule` lo exporta.
 */
@Module({
  imports: [ClientesModule],
  controllers: [ClinicasController],
  providers: [ClinicasService],
})
export class ClinicasModule {}
