const express = require("express");
const router = express.Router();
const { crearRegistroHabito } = require("../controllers/registros.controller");
const validarHabito = require("../middlewares/validarHabito");

router.post("/", validarHabito, crearRegistroHabito);

module.exports = router;
