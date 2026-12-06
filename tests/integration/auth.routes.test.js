const request = require('supertest');
const createApp = require('../../src/app');

const app = createApp();

describe('POST /api/login', () => {
  it('retorna logado: true para credenciais corretas', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ login: 'adminjurassic', senha: '1' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ logado: true });
  });

  it('retorna logado: false para credenciais incorretas', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ login: 'adminjurassic', senha: 'errada' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ logado: false });
  });

  it('a rota legada /login continua funcionando (compatibilidade)', async () => {
    const res = await request(app)
      .post('/login')
      .send({ login: 'adminjurassic', senha: '1' });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ logado: true });
  });
});
