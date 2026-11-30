const servicio = require('../services/reservaService');

function crear(req, res) {
  try {
    const reserva = servicio.registrar(req.body || {});
    res.status(201).json(reserva);
  } catch (error) {
    res.status(error.status || 500).json({ error: error.message });
  }
}

function listar(req, res) {
  try {
    res.json(servicio.listar());
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = { crear, listar };