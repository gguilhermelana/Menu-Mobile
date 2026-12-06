const authService = require('../services/auth.service');

function login(req, res) {
  const { login, senha } = req.body || {};
  const logado = authService.autenticar(login, senha);
  res.json({ logado });
}

module.exports = { login };
