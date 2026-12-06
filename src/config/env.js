// Configurações da aplicação, centralizadas e carregadas de variáveis de ambiente.
// Mantém valores padrão compatíveis com o comportamento original do projeto.
const config = {
  port: process.env.PORT || 3000,
  admin: {
    login: process.env.ADMIN_LOGIN || 'adminjurassic',
    senha: process.env.ADMIN_SENHA || '1',
  },
};

module.exports = config;
