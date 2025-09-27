import express from "express";
import { db } from "./db.js";

const router = express.Router();

router.get("/:id/alumnos", async (req, res) => {
  const id = req.params.id;
  // Para mostrar "materia", en vez de id_materia
  let sql =
    "SELECT a.id, a.nombre, a.nota_1, a.nota_2, a.nota_3, m.materias AS materia " +
    "FROM ejercicio03.alumnos a " +
    "JOIN materias m ON a.id_materia = m.id " +
    "WHERE m.id = ? " +
    "ORDER BY a.alumnos";

  const [rows] = await db.execute(sql, [id]);
  res.json({ success: true, data: rows });
});

// Exportar la funcion
export default router;
