import express from "express";
import { conectarDB } from "./db.js";
import rectangulosRouter from "./rectangulos.js";

// Conexion con la base de datos
conectarDB();

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hola Mundo");
});

// Conexion con rectangulos.js
app.use("/rectangulos", rectangulosRouter);

app.listen(port, () => {
  console.log(`La aplicacion esta funcionando en el puerto ${port}`);
});
