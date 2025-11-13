const db = require("../db");

async function listarCategorias(req, res) {
  try {
    const result = await db.query(
      "SELECT id, nombre FROM categoria_habito ORDER BY nombre"
    );
    res.json(result.rows);
  } catch (err) {
    console.error("Error al listar categorías:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

async function listarHabitosPorCategoria(req, res) {
  try {
    const { categoriaId } = req.query;

    if (!categoriaId) {
      return res.status(400).json({ error: "categoriaId es requerido" });
    }

    const result = await db.query(
      "SELECT id, nombre FROM habito WHERE categoria_id = $1 ORDER BY nombre",
      [categoriaId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Error al listar hábitos:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

async function crearHabito(req, res) {
  try {
    const { nombre, categoriaId } = req.body;

    if (!nombre || !categoriaId) {
      return res.status(400).json({ error: "nombre y categoriaId son obligatorios" });
    }

    const cat = await db.query(
      "SELECT id FROM categoria_habito WHERE id = $1",
      [categoriaId]
    );

    if (cat.rows.length === 0) {
      return res.status(400).json({ error: "La categoría indicada no existe" });
    }

    const result = await db.query(
      `INSERT INTO habito (nombre, categoria_id)
       VALUES ($1, $2)
       RETURNING id, nombre, categoria_id`,
      [nombre, categoriaId]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error al crear hábito:", err);
    res.status(500).json({ error: "Error interno del servidor" });
  }
}

module.exports = {
  listarCategorias,
  listarHabitosPorCategoria,
  crearHabito
};