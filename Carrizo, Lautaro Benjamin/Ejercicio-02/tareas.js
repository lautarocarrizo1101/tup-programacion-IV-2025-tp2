import express from "express";
import { db } from "./db.js";

const router = express.Router();

// Funcion para verificar los campos de nombre y estado
async function tareasVerificar(req, res, next) {
  const { nombre, estado } = req.body;

  // Que no esten vacios
  if (!estado || !nombre) {
    return res
      .status(400)
      .json({ message: "Por favor introduzca el nombre y estado de la tarea" });
  }

  // Que el estado solo sea completo e incompleto
  if (estado !== "completo" && estado !== "incompleto") {
    return res.status(400).json({
      success: false,
      message: "El estado de la tarea solo puede ser completa o incompleta",
    });
  }

  // Buscar si el nombre se encuentra en la base de datos
  const [rows] = await db.execute(
    "SELECT * FROM ejercicio02.tareas WHERE nombre=?",
    [nombre]
  );

  // Rechazar si el nombre es igual
  if (rows.length !== 0) {
    return res.status(400).json({
      success: false,
      message: "No puede haber 2 tareas con el mismo nombre",
    });
  }

  next();
}

// Mostrar todos los elementos en la base de datos
router.get("/", async (req, res) => {
  const { estado } = req.query;
  let sql = "SELECT * FROM ejercicio02.tareas";
  let parametros = [];

  if (estado) {
    if (estado !== "completo" && estado !== "incompleto") {
      return res.status(400).json({
        success: false,
        message: "El estado solo puede ser completo o incompleto",
      });
    }
    sql += " WHERE estado=?";
    parametros.push(estado);
  }

  const [rows] = await db.execute(sql, parametros);
  res.json({ success: true, data: rows });
});

// Mostrar una tarea especifica
router.get("/:id", async (req, res) => {
  const id = req.params.id;

  const [rows] = await db.execute(
    "SELECT * FROM ejercicio02.tareas WHERE id=?",
    [id]
  );

  if (rows.length === 0) {
    return res
      .status(400)
      .json({ success: false, message: "Tarea no encontrada" });
  }

  res.json({ success: true, data: rows[0] });
});

// Agregar una tarea a la base de datos
router.post("/", tareasVerificar, async (req, res) => {
  const { nombre, estado } = req.body;

  const [result] = await db.execute(
    "INSERT INTO tareas (nombre, estado) VALUES (?,?)",
    [nombre, estado]
  );

  res.status(201).json({
    success: true,
    data: { id: result.insertId, nombre, estado },
  });
});

// Cambiar una tarea de la base de datos
router.put("/:id", tareasVerificar, async (req, res) => {
  const id = req.params.id;

  const { nombre, estado } = req.body;

  await db.execute("UPDATE tareas SET nombre=?, estado=? WHERE id=?", [
    nombre,
    estado,
    id,
  ]);

  res.json({
    success: true,
    data: { id, nombre, estado },
  });
});

// Borrar una tarea de la base de datos
router.delete("/:id", async (req, res) => {
  const id = req.params.id;

  await db.execute("DELETE FROM tareas WHERE id=?", [id]);
  res.json({ success: true, data: id });
});

// Exportar todo al index.js
export default router;
