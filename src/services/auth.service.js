const config = require('../config/env');

/**
 * Valida as credenciais de administrador.
 * Mantido simples de propósito (sem hashing/sessão) para preservar o
 * comportamento original do projeto; ver Plano de Gerenciamento de
 * Configuração, seção "Observações", para a recomendação de evolução futura.
 */
function autenticar(login, senha) {
  if (typeof login !== 'string' || typeof senha !== 'string') {
    return false;
  }
  return login === config.admin.login && senha === config.admin.senha;
}

module.exports = { autenticar };
