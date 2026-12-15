import { Test } from '@nestjs/testing';
import { RecursoNoEncontradoError } from '../common/errors/domain.errors.js';
import { ClinicaRepository } from '../clinicas/clinica.repository.js';
import { InMemoryClinicaRepository } from '../clinicas/in-memory-clinica.repository.js';
import { ClienteRepository } from './cliente.repository.js';
import { ClientesService } from './clientes.service.js';
import { CreateClienteDto } from './dto/create-cliente.dto.js';
import { InMemoryClienteRepository } from './in-memory-cliente.repository.js';

/**
 * Test unitario con los repositorios EN MEMORIA reales (no mocks).
 * Menos acoplado a cómo el servicio llama al repositorio; más parecido a un
 * test de integración. Comparalo con `clinicas.service.spec.ts`.
 */
describe('ClientesService', () => {
  let service: ClientesService;
  let clinicas: ClinicaRepository;

  const ID_CLINICA = '11111111-1111-4111-8111-111111111111';
  const dto: CreateClienteDto = {
    nombre: 'María',
    apellido: 'García',
    telefono: '555-1234',
    id_clinica: ID_CLINICA,
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        ClientesService,
        { provide: ClinicaRepository, useClass: InMemoryClinicaRepository },
        { provide: ClienteRepository, useClass: InMemoryClienteRepository },
      ],
    }).compile();

    service = moduleRef.get(ClientesService);
    clinicas = moduleRef.get(ClinicaRepository);
    await clinicas.save({
      id: ID_CLINICA,
      nombre: 'Clínica',
      direccion: 'Calle 1',
      telefono: '555',
      correo: 'a@b.com',
    });
  });

  it('crea un cliente y lo devuelve en snake_case, con opcionales en null', async () => {
    const creado = await service.create(dto);

    expect(creado).toMatchObject({
      nombre: 'María',
      id_clinica: ID_CLINICA,
      correo: null,
      direccion: null,
    });
    await expect(service.findById(creado.id)).resolves.toEqual(creado);
  });

  it('no crea el cliente si la clínica no existe', async () => {
    await expect(
      service.create({
        ...dto,
        id_clinica: '22222222-2222-4222-8222-222222222222',
      }),
    ).rejects.toBeInstanceOf(RecursoNoEncontradoError);
    await expect(service.findAll()).resolves.toHaveLength(0);
  });

  it('filtra por clínica', async () => {
    await service.create(dto);
    await service.create({ ...dto, nombre: 'Juan' });

    await expect(service.findAll(ID_CLINICA)).resolves.toHaveLength(2);
    await expect(
      service.findAll('33333333-3333-4333-8333-333333333333'),
    ).resolves.toHaveLength(0);
  });

  it('actualiza conservando el id', async () => {
    const creado = await service.create(dto);

    const actualizado = await service.update(creado.id, {
      ...dto,
      nombre: 'Mariana',
    });

    expect(actualizado).toMatchObject({ id: creado.id, nombre: 'Mariana' });
  });

  it('lanza RecursoNoEncontradoError al actualizar un cliente inexistente', async () => {
    await expect(
      service.update('44444444-4444-4444-8444-444444444444', dto),
    ).rejects.toBeInstanceOf(RecursoNoEncontradoError);
  });
});
