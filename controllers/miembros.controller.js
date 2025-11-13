const db = require("../db");

async function crearMiembro(req, res) {
  try {
    const { nombre, cedula, edad, relacion } = req.body;

    const existe = await db.query(
      "SELECT id FROM miembro_familia WHERE cedula = $1",
      [cedula]
    );

    if (existe.rows.length > 0) {
      return res.status(409).json({ error: "Ya existe un miembro con esa cédula" });
    }

    const result = await db.query(
      `INSERT INTO miembro_familia (nombre, cedula, edad, relacion)
       VALUES ($1, $2, $3, $4)
       RETURNING id, nombre, cedula, edad, relacion`,
      [nombre, cedula, edad, relacion]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error al crear miembro:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

module.exports = { crearMiembro };