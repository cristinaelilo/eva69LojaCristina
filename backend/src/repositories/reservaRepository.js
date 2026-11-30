const db = require('./db');

function buscarPorCodigo(codigo) {
  return db.prepare('SELECT * FROM reservas WHERE codigo = ?').get(codigo);
}

function guardar(reserva) {
  db.prepare(
    'INSERT INTO reservas (codigo, huesped, alojamiento, noches, tarifa_noche, total, codigo_confirmacion) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(
    reserva.codigo,
    reserva.huesped,
    reserva.alojamiento,
    reserva.noches,
    reserva.tarifa_noche,
    reserva.total,
    reserva.codigo_confirmacion
  );
  return reserva;
}

function listar() {
  return db.prepare('SELECT * FROM reservas').all();
}

module.exports = { buscarPorCodigo, guardar, listar };