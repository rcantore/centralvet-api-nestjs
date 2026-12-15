import { Test } from '@nestjs/testing';
import { RecursoNoEncontradoError } from '../common/errors/domain.errors.js';
import { ClientesService } from '../clientes/clientes.service.js';
import { Clinica } from './clinica.entity.js';
import { ClinicaRepository } from './clinica.repository.js';
import { ClinicasService } from './clinicas.service.js';

/**
 * Test unitario con MOCKS: reemplazamos las dependencias por dobles de prueba
 * (`vi.fn()`) y verificamos sólo la lógica del servicio.
 *
 * Comparalo con `clientes.service.spec.ts`, que usa los repositorios en
 * memoria reales. Las dos estrategias son válidas; cada una tiene sus
 * ventajas y sus costos.
 */
describe('ClinicasService', () => {
  let service: ClinicasService;
  let repo: {
    findAll: ReturnType<typeof vi.fn>;
    findById: ReturnType<typeof vi.fn>;
    existsById: ReturnType<typeof vi.fn>;
    save: ReturnType<typeof vi.fn>;
  };
  let clientesService: { findAll: ReturnType<typeof vi.fn> };

  const clinica: Clinica = {
    id: '11111111-1111-4111-8111-111111111111',
    nombre: 'CentralVet Test',
    direccion: 'Calle 123',
    telefono: '555-0000',
    correo: 'test@centralvet.com',
  };

  beforeEach(async () => {
    repo = {
      findAll: vi.fn(),
      findById: vi.fn(),
      existsById: vi.fn(),
      // Por defecto, save devuelve lo que recibe.
      save: vi.fn(async (c: Clinica) => c),
    };
    clientesService = { findAll: vi.fn() };

    // Armamos un módulo de testing con SÓLO lo que el servicio necesita,
    // y le decimos qué instancia usar para cada dependencia (`useValue`).
    const moduleRef = await Test.createTestingModule({
      providers: [
        ClinicasService,
        { provide: ClinicaRepository, useValue: repo },
        { provide: ClientesService, useValue: clientesService },
      ],
    }).compile();

    service = moduleRef.get(ClinicasService);
  });

  describe('findAll', () => {
    it('devuelve todas las clínicas mapeadas a DTO', async () => {
      repo.findAll.mockResolvedValue([clinica]);

      const result = await service.findAll();

      expect(result).toEqual([clinica]);
    });
  });

  describe('findById', () => {
    it('devuelve la clínica si existe', async () => {
      repo.findById.mockResolvedValue(clinica);

      await expect(service.findById(clinica.id)).resolves.toEqual(clinica);
    });

    it('lanza RecursoNoEncontradoError si no existe', async () => {
      repo.findById.mockResolvedValue(null);

      await expect(service.findById('no-existe')).rejects.toBeInstanceOf(
        RecursoNoEncontradoError,
      );
    });
  });

  describe('create', () => {
    it('genera un UUID y guarda la clínica', async () => {
      const { id: _id, ...dto } = clinica;

      const result = await service.create(dto);

      expect(result.id).toMatch(/^[0-9a-f-]{36}$/);
      expect(result).toMatchObject(dto);
      expect(repo.save).toHaveBeenCalledOnce();
    });
  });

  describe('update', () => {
    it('actualiza los datos conservando el id', async () => {
      repo.findById.mockResolvedValue(clinica);

      const result = await service.update(clinica.id, {
        nombre: 'Nuevo nombre',
        direccion: 'Nueva dirección',
        telefono: '555-1111',
        correo: 'nuevo@centralvet.com',
      });

      expect(result.id).toBe(clinica.id);
      expect(result.nombre).toBe('Nuevo nombre');
    });

    it('lanza RecursoNoEncontradoError si no existe y no guarda nada', async () => {
      repo.findById.mockResolvedValue(null);

      await expect(service.update('no-existe', clinica)).rejects.toBeInstanceOf(
        RecursoNoEncontradoError,
      );
      expect(repo.save).not.toHaveBeenCalled();
    });
  });

  describe('findClientes', () => {
    it('delega en ClientesService filtrando por clínica', async () => {
      repo.existsById.mockResolvedValue(true);
      clientesService.findAll.mockResolvedValue([]);

      await service.findClientes(clinica.id);

      expect(clientesService.findAll).toHaveBeenCalledWith(clinica.id);
    });

    it('lanza RecursoNoEncontradoError si la clínica no existe', async () => {
      repo.existsById.mockResolvedValue(false);

      await expect(service.findClientes('no-existe')).rejects.toBeInstanceOf(
        RecursoNoEncontradoError,
      );
    });
  });
});
