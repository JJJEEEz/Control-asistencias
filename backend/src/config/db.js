const { Pool } = require('pg');
require('dotenv').config();

// Pool para conectar a la BD por defecto 'postgres' y crear la BD 'control' si no existe
const adminPool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: 'postgres',
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
});

// Pool principal
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_DATABASE,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
});

const initDB = async () => {
  try {
    // 1. Verificar si existe la base de datos
    const dbCheck = await adminPool.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [process.env.DB_DATABASE]
    );

    if (dbCheck.rows.length === 0) {
      console.log(`La base de datos '${process.env.DB_DATABASE}' no existe. Creándola...`);
      await adminPool.query(`CREATE DATABASE ${process.env.DB_DATABASE}`);
      console.log(`Base de datos '${process.env.DB_DATABASE}' creada exitosamente.`);
    }
    
    // Cerrar conexin 
    await adminPool.end();

    // 2. Conectar a la BD y crear tablas
    await pool.query('SELECT NOW()');
    console.log(`Conectado a PostgreSQL en base de datos '${process.env.DB_DATABASE}' exitosamente.`);

    // Crear tabla de empleados
    await pool.query(`
      CREATE TABLE IF NOT EXISTS empleados (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        puesto VARCHAR(60) NOT NULL
      );
    `);

    // Crear tabla para las  asistencias
    await pool.query(`
      CREATE TABLE IF NOT EXISTS asistencias (
        id SERIAL PRIMARY KEY,
        empleado_id INT NOT NULL REFERENCES empleados(id) ON DELETE CASCADE,
        fecha DATE NOT NULL,
        hora_entrada TIME NOT NULL,
        hora_salida TIME NULL,
        horas_trabajadas DECIMAL(5,2) NULL
      );
    `);

    // Insertar empleados de prueba
    const res = await pool.query('SELECT COUNT(*) FROM empleados');
    const count = parseInt(res.rows[0].count, 10);
    if (count === 0) {
      console.log('Sembrando datos de empleados...');
      await pool.query(`
        INSERT INTO empleados (nombre, puesto) VALUES
        ('Juan Pérez', 'Desarrollador Backend'),
        ('Evelyn Canul', 'Desarrolladora Frontend'),
        ('Carlos Poxtan', 'Analista de QA'),
        ('Ana Luz', 'Product Owner'),
        ('David Rodríguez', 'Diseñador UI/UX');
      `);
      console.log('Empleados sembrados exitosamente.');
    }
  } catch (err) {
    console.error('Error al inicializar la base de datos:', err);
  }
};

module.exports = {
  pool,
  initDB
};
