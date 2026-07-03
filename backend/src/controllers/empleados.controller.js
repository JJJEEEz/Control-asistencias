const { pool } = require('../config/db');

// funcion para obtener todos los empleados
exports.getEmpleados = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM empleados ORDER BY id ASC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener empleados:', error);
    res.status(500).json({ error: 'Error al obtener los empleados' });
  }
};
