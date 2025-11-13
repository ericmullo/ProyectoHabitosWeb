const express = require("express");
const router = express.Router();
const {
  listarCategorias,
  listarHabitosPorCategoria,
  crearHabito
} = require("../controllers/catalogos.controller");

router.get("/categorias", listarCategorias);
router.get("/habitos", listarHabitosPorCategoria);
router.post("/habitos", crearHabito);

module.exports = router;