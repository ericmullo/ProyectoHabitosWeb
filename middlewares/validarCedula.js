function validarCedulaEcuador(cedula) {
  const regex = /^[0-9]{10}$/;
  return regex.test(cedula);
}

function validarCedulaMiddleware(req, res, next) {
  const { cedula } = req.body;

  if (!cedula) {
    return res.status(400).json({ error: "La cédula es obligatoria" });
  }

  if (!validarCedulaEcuador(cedula)) {
    return res.status(400).json({ error: "La cédula no tiene un formato válido" });
  }

  next();
}

module.exports = validarCedulaMiddleware;