import React from 'react';

const ListaEmpleados = ({ empleados, loading, error }) => {
  if (loading) return <p>Cargando empleados...</p>;
  if (error) return <p style={{ color: 'red' }}>Error: {error}</p>;

  return (
    <div className="card">
      <h2>Catálogo de Empleados</h2>
      <table className="sobria-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Puesto</th>
          </tr>
        </thead>
        <tbody>
          {empleados.length === 0 ? (
            <tr>
              <td colSpan="3" style={{ textAlign: 'center' }}>No hay empleados registrados.</td>
            </tr>
          ) : (
            empleados.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.nombre}</td>
                <td>{emp.puesto}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ListaEmpleados;
