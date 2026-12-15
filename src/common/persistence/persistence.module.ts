import { Global, Module, Provider } from '@nestjs/common';
import { ClienteRepository } from '../../clientes/cliente.repository.js';
import { InMemoryClienteRepository } from '../../clientes/in-memory-cliente.repository.js';
import { ClinicaRepository } from '../../clinicas/clinica.repository.js';
import { InMemoryClinicaRepository } from '../../clinicas/in-memory-clinica.repository.js';
import {
  EntradaHistoriaClinicaRepository,
  HistoriaClinicaRepository,
} from '../../historias-clinicas/historia-clinica.repository.js';
import {
  InMemoryEntradaHistoriaClinicaRepository,
  InMemoryHistoriaClinicaRepository,
} from '../../historias-clinicas/in-memory-historia-clinica.repository.js';
import { InMemoryMascotaRepository } from '../../mascotas/in-memory-mascota.repository.js';
import { MascotaRepository } from '../../mascotas/mascota.repository.js';

/**
 * EL lugar donde se decide qué implementación de cada repositorio se usa.
 *
 * `{ provide: X, useClass: Y }` le dice al contenedor: "cuando alguien pida
 * un X, dale una instancia de Y". Los servicios piden la clase abstracta y no
 * se enteran de que por detrás hay un Map en memoria.
 *
 * Para pasar a una base de datos real (Ejercicio 7) se escriben nuevas
 * implementaciones y se cambia SÓLO este archivo.
 *
 * `@Global()` hace que lo exportado esté disponible en todos los módulos sin
 * tener que importarlo. Usalo con moderación: para infraestructura transversal
 * como esta está bien; para lógica de negocio, mejor imports explícitos.
 */
const repositories: Provider[] = [
  { provide: ClinicaRepository, useClass: InMemoryClinicaRepository },
  { provide: ClienteRepository, useClass: InMemoryClienteRepository },
  { provide: MascotaRepository, useClass: InMemoryMascotaRepository },
  {
    provide: HistoriaClinicaRepository,
    useClass: InMemoryHistoriaClinicaRepository,
  },
  {
    provide: EntradaHistoriaClinicaRepository,
    useClass: InMemoryEntradaHistoriaClinicaRepository,
  },
];

@Global()
@Module({
  providers: repositories,
  exports: repositories,
})
export class PersistenceModule {}
