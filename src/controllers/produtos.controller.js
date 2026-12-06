const produtosService = require('../services/produtos.service');

function listarProdutos(req, res) {
  res.json(produtosService.listarProdutos());
}

function buscarProduto(req, res) {
  const produto = produtosService.buscarProdutoPorId(req.params.id);
  if (!produto) {
    return res.status(404).json({ message: 'Produto não encontrado.' });
  }
  res.json(produto);
}

module.exports = { listarProdutos, buscarProduto };
