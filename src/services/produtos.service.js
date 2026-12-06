const produtos = require('../data/produtos.json');

function listarProdutos() {
  return produtos;
}

function buscarProdutoPorId(id) {
  return produtos.find((produto) => produto.id === String(id)) || null;
}

module.exports = { listarProdutos, buscarProdutoPorId };
