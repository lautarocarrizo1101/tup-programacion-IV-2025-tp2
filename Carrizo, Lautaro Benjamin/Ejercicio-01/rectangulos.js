import express from "express";
import { db } from "./db.js";

const router = express.Router();

// Funcion para calcular la Superficie y el Perimetro
function calcularSupPer(req, res, next) {
  const { base, altura } = req.body;

  if (!base || !altura) {
    return res.status(400).json({
      success: false,
      message: "Por favor ingrese la base y la altura",
    });
  }

  if (base === altura) {
    return res.status(400).json({
      success: false,
      message: "La base y la altura no pueden ser iguales",
    });
  }

  req.body.perimetro = base * 2 + altura * 2;
  req.body.superficie = base * altura;

  next();
}

// Mostrar todos los rectangulos
router.get("/", async (req, res) => {
  let sql = "SELECT * FROM ejercicio01.rectangulo";

  const [rows] = await db.execute(sql);
  res.json({ success: true, data: rows });
});

// Mostrar los detalles de un rectangulo
router.get("/:id", async (req, res) => {
  const id = req.params.id;

  const [rows] = await db.execute("SELECT * FROM rectangulo WHERE id=?", [id]);

  if (rows.length === 0) {
    return res
      .status(400)
      .json({ success: false, message: "Rectangulo no encontrado" });
  }

  res.json({ success: true, data: rows[0] });
});

// Agregar un rectangulo a la base de datos
router.post("/", calcularSupPer, async (req, res) => {
  const { base, altura, superficie, perimetro } = req.body;

  const [result] = await db.execute(
    "INSERT INTO rectangulo (base, altura, superficie, perimetro) VALUES (?,?,?,?)",
    [base, altura, superficie, perimetro]
  );

  res.status(201).json({
    success: true,
    data: { id: result.insertId, base, altura, superficie, perimetro },
  });
});

// Cambiar un rectangulo de la base de datos
router.put("/:id", calcularSupPer, async (req, res) => {
  const id = req.params.id;

  const { base, altura, superficie, perimetro } = req.body;

  await db.execute(
    "UPDATE rectangulo SET base=?, altura=?, superficie=?, perimetro=? WHERE id=?",
    [base, altura, superficie, perimetro, id]
  );

  res.json({
    success: true,
    data: { id, base, altura, superficie, perimetro },
  });
});

// Eliminar un rectangulo de la base de datos
router.delete("/:id", async (req, res) => {
  const id = req.params.id;

  await db.execute("DELETE FROM rectangulo WHERE id=?", [id]);
  res.json({ success: true, data: id });
});

// Exportar al index.js
export default router;
