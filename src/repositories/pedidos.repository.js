// Repositório em memória para os pedidos.
// Isolar o armazenamento aqui permite trocar a implementação (ex: banco de dados)
// sem alterar services/controllers, e facilita os testes unitários (cada teste
// pode instanciar seu próprio repositório, isolado dos demais).
class PedidosRepository {
  constructor() {
    this.pedidos = [];
    this.nextId = 1;
  }

  add(pedido) {
    const registro = {
      id: this.nextId++,
      criadoEm: new Date().toISOString(),
      ...pedido,
    };
    this.pedidos.push(registro);
    return registro;
  }

  findAll() {
    return [...this.pedidos];
  }

  count() {
    return this.pedidos.length;
  }

  clear() {
    this.pedidos = [];
    this.nextId = 1;
  }
}

module.exports = {
  PedidosRepository,
  // Instância única (singleton) usada pela aplicação em tempo de execução.
  pedidosRepository: new PedidosRepository(),
};
