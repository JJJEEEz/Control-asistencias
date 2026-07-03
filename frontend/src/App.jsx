import React, { useState, useEffect } from 'react';
import ListaEmpleados from './components/ListaEmpleados';
import RegistroAsistencia from './components/RegistroAsistencia';
import ListaAsistencias from './components/ListaAsistencias';
import { fetchEmpleados, fetchAsistenciasHoy } from './services/api';
import './App.css';

function App() {
  const [empleados, setEmpleados] = useState([]);
  const [asistencias, setAsistencias] = useState([]);

  const [loadingEmp, setLoadingEmp] = useState(true);
  const [loadingAsist, setLoadingAsist] = useState(true);

  const [errorEmp, setErrorEmp] = useState(null);
  const [errorAsist, setErrorAsist] = useState(null);

  const loadEmpleados = async () => {
    try {
      setLoadingEmp(true);
      const data = await fetchEmpleados();
      setEmpleados(data);
      setErrorEmp(null);
    } catch (err) {
      setErrorEmp(err.message);
    } finally {
      setLoadingEmp(false);
    }
  };

  const loadAsistencias = async () => {
    try {
      setLoadingAsist(true);
      const data = await fetchAsistenciasHoy();
      setAsistencias(data);
      setErrorAsist(null);
    } catch (err) {
      setErrorAsist(err.message);
    } finally {
      setLoadingAsist(false);
    }
  };

  useEffect(() => {
    loadEmpleados();
    loadAsistencias();
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Sistema de Control de Asistencia</h1>
        <p className="subtitle">Gestión de entradas, salidas y horas trabajadas por empleado</p>
      </header>

      <div className="app-layout">
        <div className="layout-column">
          <RegistroAsistencia 
            empleados={empleados} 
            onSuccess={loadAsistencias} 
          />
          <ListaEmpleados 
            empleados={empleados} 
            loading={loadingEmp} 
            error={errorEmp} 
          />
        </div>
        <div className="layout-column">
          <ListaAsistencias 
            asistencias={asistencias} 
            loading={loadingAsist} 
            error={errorAsist} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;
