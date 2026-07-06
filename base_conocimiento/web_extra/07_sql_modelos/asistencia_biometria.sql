CREATE TABLE empleados (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rut VARCHAR(20) NOT NULL UNIQUE,
  nombre VARCHAR(150) NOT NULL,
  cargo VARCHAR(100),
  area VARCHAR(100),
  telefono VARCHAR(50),
  correo VARCHAR(120),
  codigo_biometrico VARCHAR(80),
  estado ENUM('Activo','Inactivo') DEFAULT 'Activo',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE turnos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  hora_entrada TIME NOT NULL,
  hora_salida TIME NOT NULL,
  dias VARCHAR(120)
);

CREATE TABLE dispositivos_biometricos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  marca VARCHAR(100),
  modelo VARCHAR(100),
  ip VARCHAR(80),
  puerto INT,
  estado ENUM('Activo','Inactivo') DEFAULT 'Activo',
  ultima_sincronizacion DATETIME
);

CREATE TABLE marcas_asistencia (
  id INT AUTO_INCREMENT PRIMARY KEY,
  empleado_id INT NOT NULL,
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  tipo_marca ENUM('Entrada','Salida') NOT NULL,
  metodo ENUM('Manual','Biometria','ImportacionCSV','API') NOT NULL,
  dispositivo_id INT NULL,
  observacion TEXT,
  raw_log JSON NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (empleado_id) REFERENCES empleados(id),
  FOREIGN KEY (dispositivo_id) REFERENCES dispositivos_biometricos(id)
);
