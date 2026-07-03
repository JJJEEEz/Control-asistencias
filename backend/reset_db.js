//Script para eliminar las tablas existentes en la base de datos PostgreSQL

const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
});

const reset = async () => {
  try {
    console.log('Eliminando tablas existentes (DROP)...');
    await pool.query('DROP TABLE IF EXISTS asistencias CASCADE');
    await pool.query('DROP TABLE IF EXISTS empleados CASCADE');
    console.log('Tablas eliminadas exitosamente.');
    await pool.end();
    process.exit(0);
  } catch (err) {
    console.error('Error al eliminar tablas:', err);
    process.exit(1);
  }
};

reset();
