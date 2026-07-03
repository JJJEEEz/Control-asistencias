-- Base de datos en postgres

-- Crear tabla de empleados
CREATE TABLE IF NOT EXISTS empleados (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  puesto VARCHAR(60) NOT NULL
);

-- Crear tabla de asistencias
CREATE TABLE IF NOT EXISTS asistencias (
  id SERIAL PRIMARY KEY,
  empleado_id INT NOT NULL REFERENCES empleados(id) ON DELETE CASCADE,
  fecha DATE NOT NULL,
  hora_entrada TIME NOT NULL,
  hora_salida TIME NULL,
  horas_trabajadas DECIMAL(5,2) NULL
);

-- Sembrar datos iniciales (5 empleados de prueba)
INSERT INTO empleados (nombre, puesto) VALUES
('Juan Pérez', 'Desarrollador Backend'),
('Evelyn Canul', 'Desarrolladora Frontend'),
('Carlos Poxtan', 'Analista de QA'),
('Ana Luz', 'Product Owner'),
('David Rodríguez', 'Diseñador UI/UX');
