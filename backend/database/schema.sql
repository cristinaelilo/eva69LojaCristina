CREATE TABLE IF NOT EXISTS reservas (
  codigo TEXT PRIMARY KEY,
  huesped TEXT NOT NULL,
  alojamiento TEXT NOT NULL,
  noches INTEGER NOT NULL CHECK (noches > 0),
  tarifa_noche REAL NOT NULL CHECK (tarifa_noche >= 0),
  total REAL NOT NULL,
  codigo_confirmacion TEXT NOT NULL
);