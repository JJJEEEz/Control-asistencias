const { pool } = require('../config/db');

// Obtenemos fecha y hora y la formateamos
const getLocalDateTime = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const fecha = `${year}-${month}-${day}`;

  const horas = String(now.getHours()).padStart(2, '0');
  const minutos = String(now.getMinutes()).padStart(2, '0');
  const segundos = String(now.getSeconds()).padStart(2, '0');
  const hora = `${horas}:${minutos}:${segundos}`;

  return { fecha, hora, now };
};

// funcion para obtener todas las asistencias de hoy
exports.getAsistenciasHoy = async (req, res) => {
  try {
    const { fecha } = getLocalDateTime();
    const result = await pool.query(
      `SELECT a.id, a.empleado_id, e.nombre, e.puesto, a.fecha, a.hora_entrada, a.hora_salida, a.horas_trabajadas 
       FROM asistencias a 
       JOIN empleados e ON a.empleado_id = e.id 
       WHERE a.fecha = $1 
       ORDER BY a.id DESC`,
      [fecha]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error al obtener asistencias de hoy:', error);
    res.status(500).json({ error: 'Error al obtener las asistencias' });
  }
};

// funcion para registrar las entradas
exports.registrarEntrada = async (req, res) => {
  try {
    const { empleado_id } = req.body;
    if (!empleado_id) {
      return res.status(400).json({ error: 'El id del empleado es requerido' });
    }
    if (isNaN(Number(empleado_id))) {
      return res.status(400).json({ error: 'El id del empleado debe ser un número válido' });
    }

    // Verificar si el empleado existe
    const empCheck = await pool.query('SELECT * FROM empleados WHERE id = $1', [empleado_id]);
    if (empCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }

    const { fecha, hora } = getLocalDateTime();

    // Verificamos que el empleado no tenga una entrada sin salida
    const activeEntry = await pool.query(
      'SELECT id FROM asistencias WHERE empleado_id = $1 AND fecha = $2 AND hora_salida IS NULL',
      [empleado_id, fecha]
    );

    if (activeEntry.rows.length > 0) {
      return res.status(409).json({ error: 'El empleado ya tiene una entrada registrada sin salida para el día de hoy.' });
    }

    // Registrar entrada
    const result = await pool.query(
      'INSERT INTO asistencias (empleado_id, fecha, hora_entrada) VALUES ($1, $2, $3) RETURNING *',
      [empleado_id, fecha, hora]
    );

    res.status(201).json({
      message: 'Entrada registrada con éxito',
      asistencia: result.rows[0]
    });
  } catch (error) {
    console.error('Error al registrar entrada:', error);
    res.status(500).json({ error: 'Error al registrar la entrada' });
  }
};

// funcion para registrar las salidas
exports.registrarSalida = async (req, res) => {
  try {
    const { empleado_id } = req.body;
    if (!empleado_id) {
      return res.status(400).json({ error: 'El id del empleado es requerido' });
    }
    if (isNaN(Number(empleado_id))) {
      return res.status(400).json({ error: 'El id del empleado debe ser un número válido' });
    }

    // Verificar si el empleado existe
    const empCheck = await pool.query('SELECT * FROM empleados WHERE id = $1', [empleado_id]);
    if (empCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Empleado no encontrado' });
    }

    const { fecha, hora: horaSalida, now: nowExit } = getLocalDateTime();

    // Verificamos que el empleado tenga una entrada sin salida
    const activeEntry = await pool.query(
      'SELECT id, fecha, hora_entrada FROM asistencias WHERE empleado_id = $1 AND fecha = $2 AND hora_salida IS NULL',
      [empleado_id, fecha]
    );

    if (activeEntry.rows.length === 0) {
      return res.status(409).json({ error: 'No hay ninguna entrada pendiente de salida para este empleado hoy.' });
    }

    const attendanceRecord = activeEntry.rows[0];
    const idAsistencia = attendanceRecord.id;
    const horaEntradaStr = attendanceRecord.hora_entrada;

    // Calcular horas trabajadas
    // Formato de horaEntradaStr puede incluir microsegundos o ser simple (ej. "08:30:00")
    // Lo convertimos a formato ISO para crear un objeto Date valido
    const entryDate = new Date(`${fecha}T${horaEntradaStr}`);
    const diffMs = nowExit - entryDate;
    let horasTrabajadas = parseFloat((diffMs / (1000 * 60 * 60)).toFixed(2));
    if (horasTrabajadas < 0) {
      horasTrabajadas = 0;
    }

    // Actualizar registro con hora_salida y horas_trabajadas
    const result = await pool.query(
      'UPDATE asistencias SET hora_salida = $1, horas_trabajadas = $2 WHERE id = $3 RETURNING *',
      [horaSalida, horasTrabajadas, idAsistencia]
    );

    res.json({
      message: 'Salida registrada con éxito',
      asistencia: result.rows[0]
    });
  } catch (error) {
    console.error('Error al registrar salida:', error);
    res.status(500).json({ error: 'Error al registrar la salida' });
  }
};
