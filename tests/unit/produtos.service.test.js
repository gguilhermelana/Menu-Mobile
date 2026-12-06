const { listarProdutos, buscarProdutoPorId } = require('../../src/services/produtos.service');

describe('produtosService', () => {
  it('lista todos os produtos do catálogo', () => {
    const produtos = listarProdutos();
    expect(Array.isArray(produtos)).toBe(true);
    expect(produtos.length).toBeGreaterThan(0);
  });

  it('encontra um produto existente pelo id', () => {
    const produto = buscarProdutoPorId('1');
    expect(produto).not.toBeNull();
    expect(produto.id).toBe('1');
  });

  it('aceita id numérico e converte para string internamente', () => {
    const produto = buscarProdutoPorId(1);
    expect(produto).not.toBeNull();
  });

  it('retorna null para um id inexistente', () => {
    expect(buscarProdutoPorId('não-existe')).toBeNull();
  });
});
