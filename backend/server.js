const app = require('./src/app');
const { initDB } = require('./src/config/db');
require('dotenv').config();

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  // Inicializar conexión y tablas de la base de datos
  await initDB();

  app.listen(PORT, () => {
    console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
  });
};

startServer();
