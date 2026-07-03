const API_URL = 'http://localhost:4000/api';

// funcion para obtener todos los empleados
export const fetchEmpleados = async () => {
  const response = await fetch(`${API_URL}/empleados`);
  if (!response.ok) {
    throw new Error('Error al obtener los empleados');
  }
  return response.json();
};

// funcion para obtener las asistencias de hoy
export const fetchAsistenciasHoy = async () => {
  const response = await fetch(`${API_URL}/asistencias/hoy`);
  if (!response.ok) {
    throw new Error('Error al obtener las asistencias de hoy');
  }
  return response.json();
};

// funcion para registrar la entrada de un empleado
export const registrarEntrada = async (empleadoId) => {
  const response = await fetch(`${API_URL}/asistencias/entrada`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ empleado_id: Number(empleadoId) }),
  });
  
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Error al registrar la entrada');
  }
  return data;
};

// funcion para registrar la salida de un empleado
export const registrarSalida = async (empleadoId) => {
  const response = await fetch(`${API_URL}/asistencias/salida`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ empleado_id: Number(empleadoId) }),
  });
  
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'Error al registrar la salida');
  }
  return data;
};
