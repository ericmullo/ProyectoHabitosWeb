// Reglas según el tipo de hábito
function validarRangoPorTipo(tipo, cantidad) {
  if (tipo === "sueno") {
    return cantidad >= 0 && cantidad <= 24;
  }

  if (tipo === "agua") {
    return cantidad >= 0 && cantidad <= 15;
  }

  if (tipo === "correr") {
    return cantidad >= 0 && cantidad <= 300;
  }

  // por defecto, solo que no sea negativa
  return cantidad >= 0;
}

async function validarHabitoMiddleware(req, res, next) {
  const { tipoNombre, cantidad, fecha } = req.body;

  if (!tipoNombre || cantidad === undefined || !fecha) {
    return res.status(400).json({
      error: "tipoNombre, cantidad y fecha son obligatorios"
    });
  }

  const numCantidad = Number(cantidad);
  if (Number.isNaN(numCantidad)) {
    return res.status(400).json({ error: "cantidad debe ser numérica" });
  }

  if (!validarRangoPorTipo(tipoNombre, numCantidad)) {
    return res.status(400).json({
      error: `La cantidad ${numCantidad} no es válida para el hábito ${tipoNombre}`
    });
  }

  next();
}

module.exports = validarHabitoMiddleware;
