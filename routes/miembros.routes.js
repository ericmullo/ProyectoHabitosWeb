const express = require("express");
const router = express.Router();
const { crearMiembro } = require("../controllers/miembros.controller");
const validarCedula = require("../middlewares/validarCedula");

router.post("/", validarCedula, crearMiembro);

module.exports = router;