const { Router } = require('express');
const pedidosController = require('../controllers/pedidos.controller');

const router = Router();

router.post('/pedidos', pedidosController.salvarPedido);
router.get('/pedidos', pedidosController.listarPedidos);

module.exports = router;
