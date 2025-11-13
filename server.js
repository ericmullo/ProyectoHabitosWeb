const express = require("express");
const cors = require("cors");
require("dotenv").config();

const miembrosRoutes = require("./routes/miembros.routes");
const catalogosRoutes = require("./routes/catalogos.routes");

const app = express();
const PORT = process.env.PORT || 3000;

const registrosRoutes = require("./routes/registros.routes");
app.use("/api/registros", registrosRoutes);


app.use(cors());
app.use(express.json());

app.use("/api/miembros", miembrosRoutes);
app.use("/api", catalogosRoutes);

app.get("/", (req, res) => {
  res.json({ mensaje: "API ProyectoWeb - Hábitos familiares" });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});