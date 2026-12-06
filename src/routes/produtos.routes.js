const { Router } = require('express');
const produtosController = require('../controllers/produtos.controller');

const router = Router();

router.get('/produtos', produtosController.listarProdutos);
router.get('/produtos/:id', produtosController.buscarProduto);

module.exports = router;
