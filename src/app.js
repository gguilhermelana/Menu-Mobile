const path = require('path');
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const pedidosRoutes = require('./routes/pedidos.routes');
const produtosRoutes = require('./routes/produtos.routes');
const authController = require('./controllers/auth.controller');
const pedidosController = require('./controllers/pedidos.controller');
const errorHandler = require('./middlewares/errorHandler');

function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  // API (rotas atuais, usadas pelo frontend a partir desta versão)
  app.use('/api', authRoutes);
  app.use('/api', pedidosRoutes);
  app.use('/api', produtosRoutes);

  // Compatibilidade com as rotas antigas (http://localhost:3000/login, etc.),
  // para o caso de algum cliente antigo ainda apontar para elas.
  app.post('/login', authController.login);
  app.post('/salvar-pedido', pedidosController.salvarPedido);
  app.get('/buscar-pedidos', pedidosController.listarPedidos);

  app.get('/health', (req, res) => res.json({ status: 'ok' }));

  // Frontend estático (HTML/CSS/JS/imagens) servido pelo mesmo processo,
  // simplificando a implantação (um único serviço/container). Fica isolado
  // em public/ para que apenas os arquivos realmente públicos sejam expostos.
  const frontendRoot = path.join(__dirname, '..', 'public');
  app.use(express.static(frontendRoot));

  app.use(errorHandler);

  return app;
}

module.exports = createApp;
