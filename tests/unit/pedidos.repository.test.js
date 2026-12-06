const { PedidosRepository } = require('../../src/repositories/pedidos.repository');

describe('PedidosRepository', () => {
  let repo;

  beforeEach(() => {
    repo = new PedidosRepository();
  });

  it('começa vazio', () => {
    expect(repo.findAll()).toEqual([]);
    expect(repo.count()).toBe(0);
  });

  it('adiciona um pedido e gera id e criadoEm automaticamente', () => {
    const registro = repo.add({ nome: 'Ana' });

    expect(registro.id).toBe(1);
    expect(registro.nome).toBe('Ana');
    expect(typeof registro.criadoEm).toBe('string');
    expect(repo.count()).toBe(1);
  });

  it('incrementa o id a cada novo pedido', () => {
    const a = repo.add({ nome: 'Ana' });
    const b = repo.add({ nome: 'Beto' });

    expect(a.id).toBe(1);
    expect(b.id).toBe(2);
  });

  it('findAll retorna uma cópia (não a referência interna)', () => {
    repo.add({ nome: 'Ana' });
    const lista = repo.findAll();
    lista.push({ nome: 'Invasor' });

    expect(repo.count()).toBe(1);
  });

  it('clear remove todos os pedidos e reinicia o contador de id', () => {
    repo.add({ nome: 'Ana' });
    repo.clear();

    expect(repo.count()).toBe(0);
    const novo = repo.add({ nome: 'Beto' });
    expect(novo.id).toBe(1);
  });
});
