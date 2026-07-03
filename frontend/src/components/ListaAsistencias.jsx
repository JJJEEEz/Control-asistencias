import React from 'react';

const ListaAsistencias = ({ asistencias, loading, error }) => {
  if (loading) return <p>Cargando asistencias de hoy...</p>;
  if (error) return <p style={{ color: 'red' }}>Error al cargar asistencias: {error}</p>;

  return (
    <div className="card">
      <h2>Asistencias del Día Actual</h2>
      <table className="sobria-table">
        <thead>
          <tr>
            <th>Empleado</th>
            <th>Puesto</th>
            <th>Entrada</th>
            <th>Salida</th>
            <th>Horas Trabajadas</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {asistencias.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center' }}>No hay registros de asistencia para hoy.</td>
            </tr>
          ) : (
            asistencias.map((asist) => {
              const estaDentro = !asist.hora_salida;
              return (
                <tr key={asist.id}>
                  <td>{asist.nombre}</td>
                  <td>{asist.puesto}</td>
                  <td>{asist.hora_entrada}</td>
                  <td>{asist.hora_salida || '--:--:--'}</td>
                  <td>{asist.horas_trabajadas !== null ? `${asist.horas_trabajadas} hrs` : '--'}</td>
                  <td>
                    <span
                      style={{
                        padding: '3px 6px',
                        borderRadius: '3px',
                        fontSize: '0.9em',
                        fontWeight: 'bold',
                        backgroundColor: estaDentro ? '#fff3cd' : '#d4edda',
                        color: estaDentro ? '#856404' : '#155724',
                        border: estaDentro ? '1px solid #ffeeba' : '1px solid #c3e6cb'
                      }}
                    >
                      {estaDentro ? 'Dentro' : 'Salió'}
                    </span>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ListaAsistencias;
