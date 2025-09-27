import express from "express";
import { db } from "./db.js";

const router = express.Router();

// Funcion para verificar los datos
async function alumnosVerificar(req, res, next) {
  const { nombre, materiaId, nota1, nota2, nota3 } = req.body;

  if (!nombre || !materiaId || !nota1 || !nota2 || !nota3) {
    return res.status(400).json({
      message:
        "Por favor introduzca todos los datos (nombre, materia y las 3 notas)",
    });
  }
  /*
  if(0 >= materiaId > 7){
    return res.status(400).json({
        success:false,
        message: "Esta materia no existe"
    });
  }
*/
  const sql = "SELECT * FROM alumnos WHERE nombre=? AND id_materia=?";
  const [rows] = await db.execute(sql, [nombre, materiaId]);
  if (rows.length !== 0) {
    return res.status(400).json({
      success: false,
      message: "Ya hay un alumno con el mismo nombre y misma materia",
    });
  }

  next();
}
// Mostrar todos los alumnos
router.get("/", async (req, res) => {
  let sql =
    "SELECT a.id, a.nombre, a.nota_1, a.nota_2, a.nota_3, m.materias AS materia " +
    "FROM alumnos a " +
    "JOIN materias m ON a.id_materia = m.id " +
    "ORDER BY a.id";

  const [rows] = await db.execute(sql);
  res.json({ success: true, data: rows });
});

// Mostrar solo un alumno
router.get("/:id", async (req, res) => {
  const id = req.params.id;

  const [rows] = await db.execute("SELECT * FROM alumnos WHERE id=?", [id]);

  if (rows.length === 0) {
    return res.status(400).json({
      success: false,
      message: "Alumno no encontrado",
    });
  }

  res.json({ success: true, data: rows[0] });
});

// Agregar un alumno a la base de datos
router.post("/", alumnosVerificar, async (req, res) => {
  const { nombre, materiaId, nota1, nota2, nota3 } = req.body;

  const [result] = await db.execute(
    "INSERT INTO alumnos (nombre, id_materia, nota_1, nota_2, nota_3) VALUE (?,?,?,?,?)",
    [nombre, materiaId, nota1, nota2, nota3]
  );

  res.json({
    success: true,
    data: { id: result.insertId, nombre, materiaId, nota1, nota2, nota3 },
  });
});

// Cambiar un alumno de la base de datos
router.put("/:id", alumnosVerificar, async (req, res) => {
  const id = req.params.id;

  const { nombre, materiaId, nota1, nota2, nota3 } = req.body;

  await db.execute(
    "UPDATE alumnos SET nombre=?, id_materia=?, nota_1=?, nota_2=?, nota_3=? WHERE id=?",
    [nombre, materiaId, nota1, nota2, nota3, id]
  );

  res.json({
    success: true,
    data: { id, nombre, materiaId, nota1, nota2, nota3 },
  });
});

// Borrar a un alumno de la base de datos
router.delete("/:id", async (req, res) => {
  const id = req.params.id;

  await db.execute("DELETE FROM alumnos WHERE id=?", [id]);
  res.json({ success: true, data: id });
});

// Exportar todo al index.js
export default router;
