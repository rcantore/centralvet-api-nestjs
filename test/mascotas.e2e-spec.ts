import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { createTestApp } from './create-test-app.js';

describe('Mascotas (e2e)', () => {
  let app: INestApplication<App>;
  let idCliente: string;

  beforeEach(async () => {
    app = await createTestApp();
    const server = app.getHttpServer();
    const { body: clinica } = await request(server).post('/api/clinicas').send({
      nombre: 'Clínica',
      direccion: 'Calle 1',
      telefono: '555',
      correo: 'c@centralvet.com',
    });
    const { body: cliente } = await request(server).post('/api/clientes').send({
      nombre: 'María',
      apellido: 'García',
      telefono: '555',
      id_clinica: clinica.id,
    });
    idCliente = cliente.id;
  });

  afterEach(async () => {
    await app.close();
  });

  it('POST /api/mascotas crea una mascota del cliente', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/mascotas')
      .send({
        nombre: 'Luna',
        especie: 'Perro',
        fecha_nacimiento: '2021-03-15',
        id_cliente: idCliente,
      })
      .expect(201);

    expect(res.body).toMatchObject({
      nombre: 'Luna',
      raza: null,
      id_cliente: idCliente,
    });
  });

  it('POST con una fecha inválida -> 400', () => {
    return request(app.getHttpServer())
      .post('/api/mascotas')
      .send({
        nombre: 'Luna',
        especie: 'Perro',
        fecha_nacimiento: '2021-02-30',
        id_cliente: idCliente,
      })
      .expect(400);
  });

  it('GET /api/mascotas?id_cliente= filtra por cliente', async () => {
    const server = app.getHttpServer();
    await request(server)
      .post('/api/mascotas')
      .send({ nombre: 'Luna', especie: 'Perro', id_cliente: idCliente })
      .expect(201);

    const res = await request(server)
      .get(`/api/mascotas?id_cliente=${idCliente}`)
      .expect(200);

    expect(res.body).toHaveLength(1);
  });

  // Ejercicios 1, 2 y 4
  it.todo('PUT /api/mascotas/:id -> 200 con la mascota actualizada');
  it.todo('PUT /api/mascotas/:id de una mascota inexistente -> 404');
  it.todo('DELETE /api/mascotas/:id -> 204, y después GET -> 404');
  it.todo('GET /api/mascotas/:id/historia-clinica -> 200 con la historia');
  it.todo(
    'GET /api/mascotas/:id/historia-clinica de una mascota sin historia -> 404',
  );
});
