import { Module } from '@nestjs/common';
import { ClientesModule } from './clientes/clientes.module.js';
import { ClinicasModule } from './clinicas/clinicas.module.js';
import { PersistenceModule } from './common/persistence/persistence.module.js';
import { HealthController } from './health/health.controller.js';
import { HistoriasClinicasModule } from './historias-clinicas/historias-clinicas.module.js';
import { MascotasModule } from './mascotas/mascotas.module.js';
import { SeedModule } from './seed/seed.module.js';

/** Módulo raíz: arma el árbol de módulos de la aplicación. */
@Module({
  imports: [
    PersistenceModule,
    ClinicasModule,
    ClientesModule,
    MascotasModule,
    HistoriasClinicasModule,
    SeedModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
