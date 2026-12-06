const { PedidosRepository } = require('../../src/repositories/pedidos.repository');
const {
  criarPedido,
  listarPedidos,
  validarPedido,
  ValidationError,
} = require('../../src/services/pedidos.service');

describe('pedidosService', () => {
  let repo;

  beforeEach(() => {
    repo = new PedidosRepository();
  });

  describe('validarPedido', () => {
    it('não lança erro quando os campos obrigatórios estão presentes', () => {
      expect(() =>
        validarPedido({ nome: 'Ana', contato: '31999999999', endereco: 'Rua A, 1' })
      ).not.toThrow();
    });

    it('lança ValidationError quando falta nome', () => {
      expect(() => validarPedido({ contato: 'x', endereco: 'y' })).toThrow(ValidationError);
    });

    it('lança ValidationError quando o corpo é nulo', () => {
      expect(() => validarPedido(null)).toThrow(ValidationError);
    });
  });

  describe('criarPedido', () => {
    it('cria o pedido com valores padrão para campos opcionais', () => {
      const pedido = criarPedido(
        { nome: 'Ana', contato: '31999999999', endereco: 'Rua A, 1' },
        repo
      );

      expect(pedido.id).toBe(1);
      expect(pedido.resumoPedido).toBe('');
      expect(pedido.observacoes).toBe('');
      expect(pedido.valor).toBeNull();
    });

    it('preserva resumoPedido e valor quando informados', () => {
      const pedido = criarPedido(
        {
          nome: 'Ana',
          contato: '31999999999',
          endereco: 'Rua A, 1',
          resumoPedido: '1x Hamburguer',
          valor: 19.98,
        },
        repo
      );

      expect(pedido.resumoPedido).toBe('1x Hamburguer');
      expect(pedido.valor).toBe(19.98);
    });

    it('propaga ValidationError quando dados são inválidos', () => {
      expect(() => criarPedido({ nome: 'Ana' }, repo)).toThrow(ValidationError);
      expect(repo.count()).toBe(0);
    });
  });

  describe('listarPedidos', () => {
    it('retorna todos os pedidos criados, na ordem de criação', () => {
      criarPedido({ nome: 'Ana', contato: 'a', endereco: 'a' }, repo);
      criarPedido({ nome: 'Beto', contato: 'b', endereco: 'b' }, repo);

      const pedidos = listarPedidos(repo);
      expect(pedidos.map((p) => p.nome)).toEqual(['Ana', 'Beto']);
    });
  });
});
