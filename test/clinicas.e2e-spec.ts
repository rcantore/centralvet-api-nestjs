import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { createTestApp } from './create-test-app.js';

/**
 * Tests end-to-end: requests HTTP reales contra la app levantada en memoria.
 * Prueban todo junto: routing, validación, servicio, repositorio y errores.
 */
describe('Clínicas (e2e)', () => {
  let app: INestApplication<App>;

  const nuevaClinica = {
    nombre: 'CentralVet Rosario',
    direccion: 'Bv. Oroño 100',
    telefono: '+54 341 000-0000',
    correo: 'rosario@centralvet.com',
  };

  beforeEach(async () => {
    app = await createTestApp();
  });

  afterEach(async () => {
    await app.close();
  });

  it('GET /api/health -> 200', () => {
    return request(app.getHttpServer())
      .get('/api/health')
      .expect(200)
      .expect((res) => expect(res.body.status).toBe('ok'));
  });

  it('POST + GET + PUT: ciclo completo de una clínica', async () => {
    const server = app.getHttpServer();

    const creada = await request(server)
      .post('/api/clinicas')
      .send(nuevaClinica)
      .expect(201);
    expect(creada.body).toMatchObject(nuevaClinica);
    const id: string = creada.body.id;

    await request(server).get(`/api/clinicas/${id}`).expect(200, creada.body);

    const lista = await request(server).get('/api/clinicas').expect(200);
    expect(lista.body).toHaveLength(1);

    const actualizada = await request(server)
      .put(`/api/clinicas/${id}`)
      .send({ ...nuevaClinica, nombre: 'CentralVet Rosario Centro' })
      .expect(200);
    expect(actualizada.body).toMatchObject({
      id,
      nombre: 'CentralVet Rosario Centro',
    });
  });

  it('POST con datos inválidos -> 400 con la lista de errores', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/clinicas')
      .send({ nombre: '', correo: 'no-es-un-mail' })
      .expect(400);

    expect(res.body).toMatchObject({
      status: 400,
      message: 'Error de validación',
    });
    expect(res.body.errors).toEqual(
      expect.arrayContaining([
        'nombre: El nombre es obligatorio',
        'correo: El correo debe ser válido',
      ]),
    );
    expect(res.body.timestamp).toBeDefined();
  });

  it('POST con propiedades desconocidas -> 400', () => {
    return request(app.getHttpServer())
      .post('/api/clinicas')
      .send({ ...nuevaClinica, es_admin: true })
      .expect(400);
  });

  it('GET de una clínica inexistente -> 404', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/clinicas/00000000-0000-4000-8000-000000000000')
      .expect(404);

    expect(res.body.message).toContain('no encontrado');
  });

  it('GET con un id que no es UUID -> 400', () => {
    return request(app.getHttpServer()).get('/api/clinicas/123').expect(400);
  });

  it('GET /api/clinicas/:id/clientes devuelve sólo los clientes de esa clínica', async () => {
    const server = app.getHttpServer();
    const { body: c1 } = await request(server)
      .post('/api/clinicas')
      .send(nuevaClinica);
    const { body: c2 } = await request(server)
      .post('/api/clinicas')
      .send(nuevaClinica);
    const cliente = { nombre: 'Ana', apellido: 'López', telefono: '555' };
    await request(server)
      .post('/api/clientes')
      .send({ ...cliente, id_clinica: c1.id })
      .expect(201);
    await request(server)
      .post('/api/clientes')
      .send({ ...cliente, id_clinica: c2.id })
      .expect(201);

    const res = await request(server)
      .get(`/api/clinicas/${c1.id}/clientes`)
      .expect(200);

    expect(res.body).toHaveLength(1);
    expect(res.body[0].id_clinica).toBe(c1.id);
  });
});
