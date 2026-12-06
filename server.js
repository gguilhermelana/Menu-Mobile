const createApp = require('./src/app');
const config = require('./src/config/env');

const app = createApp();

app.listen(config.port, () => {
  console.log(`Servidor rodando em http://localhost:${config.port}`);
});
