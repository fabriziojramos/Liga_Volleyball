import { Router } from "express";
import { arbitros, type Arbitro } from "../types/arbitros.types.js";

const router = Router();
let siguienteArbitroId = 1;

// Consultar todos los árbitros
router.get("/", (_req, res) => {
  res.json(arbitros);
});

// Inscribir un árbitro
router.post("/", (req, res) => {
  const { nombre } = req.body;

  if (typeof nombre !== "string" || nombre.trim() === "") {
    return res.status(400).json({
      mensaje: "El nombre del árbitro es obligatorio",
    });
  }

  const nombreLimpio = nombre.trim();

  const yaExiste = arbitros.some(
    (arbitro) => arbitro.nombre.toLowerCase() === nombreLimpio.toLowerCase(),
  );

  if (yaExiste) {
    return res.status(409).json({
      mensaje: "El árbitro ya está inscrito",
    });
  }

  const nuevoArbitro: Arbitro = {
    id: siguienteArbitroId++,
    nombre: nombreLimpio,
  };

  arbitros.push(nuevoArbitro);

  return res.status(201).json(nuevoArbitro);
});

// Consultar un árbitro
router.get("/:arbitroId", (req, res) => {
  const arbitroId = Number(req.params.arbitroId);
  const arbitro = arbitros.find((item) => item.id === arbitroId);

  if (!arbitro) {
    return res.status(404).json({
      mensaje: "Árbitro no encontrado",
    });
  }

  return res.json(arbitro);
});

export default router;
