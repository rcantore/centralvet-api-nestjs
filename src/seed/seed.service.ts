import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ClienteRepository } from '../clientes/cliente.repository.js';
import { ClinicaRepository } from '../clinicas/clinica.repository.js';
import {
  EntradaHistoriaClinicaRepository,
  HistoriaClinicaRepository,
} from '../historias-clinicas/historia-clinica.repository.js';
import { MascotaRepository } from '../mascotas/mascota.repository.js';

/**
 * Carga datos de ejemplo al arrancar (los mismos que la versión Spring Boot).
 *
 * `OnApplicationBootstrap` es un hook del ciclo de vida: Nest llama a
 * `onApplicationBootstrap()` cuando todos los módulos ya están inicializados.
 *
 * Se desactiva con SEED=false y no corre durante los tests (NODE_ENV=test,
 * que Vitest setea automáticamente), así cada test arranca con la base vacía.
 *
 * Los ids son fijos para que sea fácil probar con curl o Swagger.
 */
@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    private readonly clinicas: ClinicaRepository,
    private readonly clientes: ClienteRepository,
    private readonly mascotas: MascotaRepository,
    private readonly historias: HistoriaClinicaRepository,
    private readonly entradas: EntradaHistoriaClinicaRepository,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    if (process.env.NODE_ENV === 'test' || process.env.SEED === 'false') {
      return;
    }
    if ((await this.clinicas.findAll()).length > 0) {
      return;
    }
    await this.seed();
    this.logger.log('Datos de ejemplo cargados (desactivar con SEED=false)');
  }

  private async seed(): Promise<void> {
    const id = (n: number) =>
      `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;

    // Clínicas: 1xx
    await this.clinicas.save({
      id: id(101),
      nombre: 'CentralVet Buenos Aires',
      direccion: 'Av. Corrientes 1234, CABA',
      telefono: '+54 11 4567-8901',
      correo: 'buenosaires@centralvet.com',
    });
    await this.clinicas.save({
      id: id(102),
      nombre: 'CentralVet Córdoba',
      direccion: 'Av. Colón 567, Córdoba',
      telefono: '+54 351 456-7890',
      correo: 'cordoba@centralvet.com',
    });

    // Clientes: 2xx
    await this.clientes.save({
      id: id(201),
      nombre: 'María',
      apellido: 'García',
      correo: 'maria.garcia@email.com',
      telefono: '+54 11 5678-1234',
      direccion: 'Calle Florida 456, CABA',
      clinicaId: id(101),
    });
    await this.clientes.save({
      id: id(202),
      nombre: 'Juan',
      apellido: 'Pérez',
      correo: 'juan.perez@email.com',
      telefono: '+54 11 9876-5432',
      direccion: 'Av. Santa Fe 789, CABA',
      clinicaId: id(101),
    });
    await this.clientes.save({
      id: id(203),
      nombre: 'Laura',
      apellido: 'Martínez',
      correo: 'laura.martinez@email.com',
      telefono: '+54 351 234-5678',
      direccion: 'Bv. San Juan 123, Córdoba',
      clinicaId: id(102),
    });

    // Mascotas: 3xx
    await this.mascotas.save({
      id: id(301),
      nombre: 'Luna',
      especie: 'Perro',
      raza: 'Labrador',
      fechaNacimiento: '2021-03-15',
      clienteId: id(201),
    });
    await this.mascotas.save({
      id: id(302),
      nombre: 'Milo',
      especie: 'Gato',
      raza: 'Siamés',
      fechaNacimiento: '2022-07-20',
      clienteId: id(201),
    });
    await this.mascotas.save({
      id: id(303),
      nombre: 'Rocky',
      especie: 'Perro',
      raza: 'Pastor Alemán',
      fechaNacimiento: '2020-01-10',
      clienteId: id(202),
    });
    await this.mascotas.save({
      id: id(304),
      nombre: 'Coco',
      especie: 'Perro',
      raza: 'Caniche',
      fechaNacimiento: null,
      clienteId: id(203),
    });

    // Historias clínicas: 4xx
    const ahora = new Date();
    await this.historias.save({
      id: id(401),
      mascotaId: id(301),
      clienteId: id(201),
      fechaCreacion: ahora,
      fechaActualizacion: ahora,
    });
    await this.historias.save({
      id: id(402),
      mascotaId: id(303),
      clienteId: id(202),
      fechaCreacion: ahora,
      fechaActualizacion: ahora,
    });

    // Entradas: 5xx
    await this.entradas.save({
      id: id(501),
      historiaClinicaId: id(401),
      fecha: new Date('2024-01-15T10:30:00Z'),
      descripcion: 'Consulta de rutina anual',
      diagnostico: 'Estado de salud general bueno',
      tratamiento: 'Vacunación antirrábica aplicada',
      notas: 'Próximo control en 6 meses',
    });
    await this.entradas.save({
      id: id(502),
      historiaClinicaId: id(401),
      fecha: new Date('2024-06-20T14:00:00Z'),
      descripcion: 'Control semestral',
      diagnostico: 'Leve irritación en la piel',
      tratamiento:
        'Crema dermatológica aplicada. Dieta hipoalergénica recomendada.',
      notas: null,
    });
    await this.entradas.save({
      id: id(503),
      historiaClinicaId: id(402),
      fecha: new Date('2024-03-10T09:00:00Z'),
      descripcion: 'Emergencia - cojera en pata trasera derecha',
      diagnostico: 'Esguince leve en articulación',
      tratamiento: 'Antiinflamatorio recetado. Reposo por 2 semanas.',
      notas: 'Radiografía descartó fractura',
    });
  }
}
