const repositorio = require('../repositories/reservaRepository');

function crearError(mensaje, status) {
  const error = new Error(mensaje);
  error.status = status;
  return error;
}

function calcularTotal(noches, tarifa, alojamiento) {
  const base = noches * tarifa;
  let total = base;

  if (noches > 7) {
    total = total - base * 0.10;
  }

  const primeraLetra = alojamiento.trim().charAt(0).toLowerCase();
  if ('aeiouáéíóú'.includes(primeraLetra)) {
    total = total - 20;
  }

  if (total < 0) {
    total = 0;
  }

  return Math.round(total * 100) / 100;
}

function calcularCodigoConfirmacion(codigo, huesped, noches) {
  const inicio = codigo.substring(0, 3);
  const longitud = huesped.trim().length;
  const ultimoDigito = String(noches).slice(-1);
  return inicio + longitud + ultimoDigito;
}

function validar(datos) {
  const { codigo, huesped, alojamiento, noches, tarifa_noche } = datos;

  if (typeof codigo !== 'string' || codigo.trim() === '') {
    throw crearError('El código es obligatorio', 400);
  }
  if (typeof huesped !== 'string' || huesped.trim() === '') {
    throw crearError('El huésped es obligatorio', 400);
  }
  if (typeof alojamiento !== 'string' || alojamiento.trim() === '') {
    throw crearError('El alojamiento es obligatorio', 400);
  }
  if (!Number.isInteger(noches) || noches <= 0) {
    throw crearError('Las noches deben ser un número entero mayor que cero', 400);
  }
  if (typeof tarifa_noche !== 'number' || isNaN(tarifa_noche) || tarifa_noche < 0) {
    throw crearError('La tarifa por noche debe ser un número no negativo', 400);
  }
  if (codigo.charAt(3) !== '-') {
    throw crearError('El código debe tener un guion en la cuarta posición (ej: RES-123)', 400);
  }
  if (repositorio.buscarPorCodigo(codigo)) {
    throw crearError('Ya existe una reserva con ese código', 409);
  }
}

function registrar(datos) {
  validar(datos);

  const reserva = {
    codigo: datos.codigo,
    huesped: datos.huesped,
    alojamiento: datos.alojamiento,
    noches: datos.noches,
    tarifa_noche: datos.tarifa_noche,
    total: calcularTotal(datos.noches, datos.tarifa_noche, datos.alojamiento),
    codigo_confirmacion: calcularCodigoConfirmacion(datos.codigo, datos.huesped, datos.noches)
  };

  return repositorio.guardar(reserva);
}

function listar() {
  return repositorio.listar();
}

module.exports = { registrar, listar };