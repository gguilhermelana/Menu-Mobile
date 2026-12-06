const { pedidosRepository } = require('../repositories/pedidos.repository');

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
  }
}

const CAMPOS_OBRIGATORIOS = ['nome', 'contato', 'endereco'];

/**
 * Garante que o payload recebido tem o mínimo necessário para ser um pedido
 * válido. Lança ValidationError (tratado pelo middleware de erros) quando
 * algo obrigatório estiver faltando.
 */
function validarPedido(dados) {
  if (!dados || typeof dados !== 'object') {
    throw new ValidationError('Corpo da requisição inválido.');
  }

  const faltando = CAMPOS_OBRIGATORIOS.filter((campo) => !dados[campo]);
  if (faltando.length > 0) {
    throw new ValidationError(`Campos obrigatórios ausentes: ${faltando.join(', ')}`);
  }
}

function criarPedido(dados, repository = pedidosRepository) {
  validarPedido(dados);

  const pedido = {
    nome: dados.nome,
    contato: dados.contato,
    endereco: dados.endereco,
    resumoPedido: dados.resumoPedido || '',
    observacoes: dados.observacoes || '',
    valor: Number.isFinite(dados.valor) ? dados.valor : null,
  };

  return repository.add(pedido);
}

function listarPedidos(repository = pedidosRepository) {
  return repository.findAll();
}

module.exports = { criarPedido, listarPedidos, validarPedido, ValidationError };
