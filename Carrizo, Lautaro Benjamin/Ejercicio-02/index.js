import express from "express";
import { conectarDB } from "./db.js";
import tareasRouter from "./tareas.js";

conectarDB();

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", async (req, res) => {
  res.send("Hola Mundo");
});

// Uso del archivo tareas.js
app.use("/tareas", tareasRouter);

app.listen(port, () => {
  console.log(`La aplicacion esta funcionando en el port ${port}`);
});
