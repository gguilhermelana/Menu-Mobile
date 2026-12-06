const request = require('supertest');
const createApp = require('../../src/app');
const { pedidosRepository } = require('../../src/repositories/pedidos.repository');

const app = createApp();

describe('/api/pedidos', () => {
  beforeEach(() => {
    pedidosRepository.clear();
  });

  it('POST cria um pedido válido e retorna 201', async () => {
    const res = await request(app).post('/api/pedidos').send({
      nome: 'Ana',
      contato: '31999999999',
      endereco: 'Rua A, 1',
      resumoPedido: '1x Hamburguer Artesanal',
    });

    expect(res.status).toBe(201);
    expect(res.body.pedido).toMatchObject({ nome: 'Ana', contato: '31999999999' });
  });

  it('POST retorna 400 quando faltam campos obrigatórios', async () => {
    const res = await request(app).post('/api/pedidos').send({ nome: 'Ana' });

    expect(res.status).toBe(400);
    expect(res.body.message).toMatch(/obrigatórios/);
  });

  it('GET retorna a lista de pedidos já criados', async () => {
    await request(app)
      .post('/api/pedidos')
      .send({ nome: 'Ana', contato: 'a', endereco: 'a' });
    await request(app)
      .post('/api/pedidos')
      .send({ nome: 'Beto', contato: 'b', endereco: 'b' });

    const res = await request(app).get('/api/pedidos');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body.map((p) => p.nome)).toEqual(['Ana', 'Beto']);
  });

  it('as rotas legadas /salvar-pedido e /buscar-pedidos continuam funcionando', async () => {
    await request(app)
      .post('/salvar-pedido')
      .send({ nome: 'Carlos', contato: 'c', endereco: 'c' });

    const res = await request(app).get('/buscar-pedidos');

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].nome).toBe('Carlos');
  });
});
