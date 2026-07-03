const express = require('express');
const cors = require('cors');
const empleadosRoutes = require('./routes/empleados.routes');
const asistenciasRoutes = require('./routes/asistencias.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/empleados', empleadosRoutes);
app.use('/api/asistencias', asistenciasRoutes);

// Ruta para verificar que el servidor está corriendo
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor Express corriendo correctamente' });
});

module.exports = app;
