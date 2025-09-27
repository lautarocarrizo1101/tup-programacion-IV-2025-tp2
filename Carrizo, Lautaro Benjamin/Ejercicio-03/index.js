import express from "express";
import { conectarDB } from "./db.js";
import alumnosRouter from "./alumnos.js";
import materiasRouter from "./materias.js";

conectarDB();

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", async (req, res) => {
  res.send("Hola Mundo");
});

// Uso del archivo alumnos.js
app.use("/alumnos", alumnosRouter);
// Uso del archivo materias.js
app.use("/materias", materiasRouter);

app.listen(port, () => {
  console.log(`La aplicacion esta funcionando en el port ${port}`);
});
