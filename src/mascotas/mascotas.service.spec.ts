import { Test } from '@nestjs/testing';
import { RecursoNoEncontradoError } from '../common/errors/domain.errors.js';
import { ClienteRepository } from '../clientes/cliente.repository.js';
import { InMemoryClienteRepository } from '../clientes/in-memory-cliente.repository.js';
import { CreateMascotaDto } from './dto/create-mascota.dto.js';
import { InMemoryMascotaRepository } from './in-memory-mascota.repository.js';
import { MascotaRepository } from './mascota.repository.js';
import { MascotasService } from './mascotas.service.js';

describe('MascotasService', () => {
  let service: MascotasService;

  const ID_CLIENTE = '22222222-2222-4222-8222-222222222222';
  const dto: CreateMascotaDto = {
    nombre: 'Luna',
    especie: 'Perro',
    raza: 'Labrador',
    fecha_nacimiento: '2021-03-15',
    id_cliente: ID_CLIENTE,
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        MascotasService,
        { provide: MascotaRepository, useClass: InMemoryMascotaRepository },
        { provide: ClienteRepository, useClass: InMemoryClienteRepository },
      ],
    }).compile();

    service = moduleRef.get(MascotasService);
    await moduleRef.get(ClienteRepository).save({
      id: ID_CLIENTE,
      nombre: 'María',
      apellido: 'García',
      correo: null,
      telefono: '555',
      direccion: null,
      clinicaId: '11111111-1111-4111-8111-111111111111',
    });
  });

  describe('create / findById / findAll (ya implementados)', () => {
    it('crea una mascota y la puede recuperar', async () => {
      const creada = await service.create(dto);

      expect(creada).toMatchObject({
        nombre: 'Luna',
        fecha_nacimiento: '2021-03-15',
      });
      await expect(service.findById(creada.id)).resolves.toEqual(creada);
    });

    it('no crea la mascota si el cliente no existe', async () => {
      await expect(
        service.create({
          ...dto,
          id_cliente: '99999999-9999-4999-8999-999999999999',
        }),
      ).rejects.toBeInstanceOf(RecursoNoEncontradoError);
    });

    it('filtra por cliente', async () => {
      await service.create(dto);

      await expect(service.findAll(ID_CLIENTE)).resolves.toHaveLength(1);
      await expect(
        service.findAll('99999999-9999-4999-8999-999999999999'),
      ).resolves.toHaveLength(0);
    });
  });

  // EJERCICIO 1: convertí cada `it.todo` en un `it` con su implementación.
  describe('update', () => {
    it.todo('actualiza los datos de la mascota conservando el id');
    it.todo('lanza RecursoNoEncontradoError si la mascota no existe');
    it.todo('lanza RecursoNoEncontradoError si el nuevo cliente no existe');
  });

  // EJERCICIO 2
  describe('delete', () => {
    it.todo(
      'elimina la mascota (después, findById lanza RecursoNoEncontradoError)',
    );
    it.todo('lanza RecursoNoEncontradoError si la mascota no existe');
  });
});
