const db = require("../db");

async function crearRegistroHabito(req, res) {
  try {
    const { miembroId, tipoNombre, cantidad, fecha } = req.body;

    // Verificar miembro
    const miembro = await db.query(
      "SELECT id, familia_id FROM miembro_familia WHERE id = $1",
      [miembroId]
    );
    if (miembro.rows.length === 0) {
      return res.status(400).json({ error: "El miembro no existe" });
    }

    // Buscar o crear tipo_habito
    let tipo = await db.query(
      "SELECT id FROM tipo_habito WHERE nombre = $1",
      [tipoNombre]
    );

    if (tipo.rows.length === 0) {
      tipo = await db.query(
        "INSERT INTO tipo_habito (nombre) VALUES ($1) RETURNING id",
        [tipoNombre]
      );
    }

    const tipoId = tipo.rows[0].id;

    const result = await db.query(
      `INSERT INTO registro_habito (miembro_id, tipo_habito_id, fecha, cantidad, unidad)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [miembroId, tipoId, fecha, cantidad, "horas"]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error registro hábito:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

module.exports = { crearRegistroHabito };
