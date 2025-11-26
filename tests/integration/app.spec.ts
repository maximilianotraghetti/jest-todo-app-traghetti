import supertest from 'supertest';
import { createApp } from '../../src/app';
import type { Application } from 'express';

describe('Todo API', () => {
  let app: Application;

  beforeEach(() => {
    app = createApp();
  });

  it('GET /health -> 200', async () => {
    const res = await supertest(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });

  it('POST /todos crea un todo', async () => {
    const res = await supertest(app)
      .post('/todos')
      .send({ title: 'Probar API' });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('Probar API');
  });

  it('flujo: crear -> listar -> toggle -> borrar', async () => {
    const create = await supertest(app).post('/todos').send({ title: 'Flujo' });
    const id = create.body.id as string;

    const list = await supertest(app).get('/todos');
    expect(Array.isArray(list.body)).toBe(true);
    expect(list.body.some((t: any) => t.id === id)).toBe(true);

    const toggle = await supertest(app).patch(`/todos/${id}/toggle`);
    expect(toggle.body.completed).toBe(true);

    const del = await supertest(app).delete(`/todos/${id}`);
    expect(del.status).toBe(204);

    const list2 = await supertest(app).get('/todos');
    expect(list2.body.some((t: any) => t.id === id)).toBe(false);
  });

  it('POST /todos con título inválido -> 400', async () => {
    const res = await supertest(app).post('/todos').send({ title: 'a' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('GET /todos/stats devuelve los totales', async () => {
    await supertest(app).post('/todos').send({ title: 'AA' });
    const b = await supertest(app).post('/todos').send({ title: 'BB' });
    await supertest(app).post('/todos').send({ title: 'CC' });

    await supertest(app).patch(`/todos/${b.body.id}/toggle`);

    const res = await supertest(app).get('/todos/stats');

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ total: 3, completed: 1, pending: 2 });
  });
});
