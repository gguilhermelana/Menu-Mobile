const request = require('supertest');
const createApp = require('../../src/app');

const app = createApp();

describe('/api/produtos', () => {
  it('GET /api/produtos lista o catálogo', async () => {
    const res = await request(app).get('/api/produtos');

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /api/produtos/:id retorna um produto existente', async () => {
    const res = await request(app).get('/api/produtos/1');

    expect(res.status).toBe(200);
    expect(res.body.id).toBe('1');
  });

  it('GET /api/produtos/:id retorna 404 para id inexistente', async () => {
    const res = await request(app).get('/api/produtos/999');

    expect(res.status).toBe(404);
  });
});
