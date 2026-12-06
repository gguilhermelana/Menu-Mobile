const pedidosService = require('../services/pedidos.service');

function salvarPedido(req, res, next) {
  try {
    const pedido = pedidosService.criarPedido(req.body);
    res.status(201).json({ message: 'Pedido recebido e salvo com sucesso.', pedido });
  } catch (err) {
    next(err);
  }
}

function listarPedidos(req, res) {
  res.json(pedidosService.listarPedidos());
}

module.exports = { salvarPedido, listarPedidos };
