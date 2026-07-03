import React, { useState } from 'react';
import { registrarEntrada, registrarSalida } from '../services/api';

const RegistroAsistencia = ({ empleados, onSuccess }) => {
  const [selectedEmpleadoId, setSelectedEmpleadoId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const clearMessages = () => {
    setMessage('');
    setError('');
  };

  const handleAction = async (actionType) => {
    if (!selectedEmpleadoId) {
      setError('Por favor, seleccione un empleado.');
      return;
    }

    clearMessages();

    try {
      let res;
      if (actionType === 'entrada') {
        res = await registrarEntrada(selectedEmpleadoId);
      } else {
        res = await registrarSalida(selectedEmpleadoId);
      }
      setMessage(res.message);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="card">
      <h2>Registro de Asistencia</h2>
      
      <div className="form-group">
        <label htmlFor="select-empleado">Empleado: </label>
        <select
          id="select-empleado"
          value={selectedEmpleadoId}
          onChange={(e) => {
            setSelectedEmpleadoId(e.target.value);
            clearMessages();
          }}
        >
          <option value="">-- Seleccione un empleado --</option>
          {empleados.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.nombre} - {emp.puesto}
            </option>
          ))}
        </select>
      </div>

      <div className="button-group" style={{ marginTop: '15px' }}>
        <button
          className="btn btn-primary"
          onClick={() => handleAction('entrada')}
          style={{ marginRight: '10px' }}
        >
          Registrar Entrada
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => handleAction('salida')}
        >
          Registrar Salida
        </button>
      </div>

      {message && <div style={{ color: 'green', marginTop: '15px', fontWeight: 'bold' }}>{message}</div>}
      {error && <div style={{ color: 'red', marginTop: '15px', fontWeight: 'bold' }}>Error: {error}</div>}
    </div>
  );
};

export default RegistroAsistencia;
