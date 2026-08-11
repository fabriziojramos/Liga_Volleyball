import { Router } from "express";

interface Jugador {
  id: number;
  nombre: string;
  posicion: string;
}

interface Equipo {
  id: number;
  nombre: string;
  jugadores: Jugador[];
}

const router = Router();

const equipos: Equipo[] = [];

let siguienteEquipoId = 1;
let siguienteJugadorId = 1;

// Obtener todos los equipos
router.get("/", (_req, res) => {
  res.json(equipos);
});

// Inscribir un equipo
router.post("/", (req, res) => {
  const { nombre } = req.body;

  if (typeof nombre !== "string" || nombre.trim() === "") {
    return res.status(400).json({
      mensaje: "El nombre del equipo es obligatorio"
    });
  }

  const nombreLimpio = nombre.trim();

  const equipoExistente = equipos.some(
    (equipo) =>
      equipo.nombre.toLowerCase() === nombreLimpio.toLowerCase()
  );

  if (equipoExistente) {
    return res.status(409).json({
      mensaje: "Ya existe un equipo con ese nombre"
    });
  }

  const nuevoEquipo: Equipo = {
    id: siguienteEquipoId++,
    nombre: nombreLimpio,
    jugadores: []
  };

  equipos.push(nuevoEquipo);

  return res.status(201).json(nuevoEquipo);
});

// Obtener los jugadores de un equipo
router.get("/:equipoId/jugadores", (req, res) => {
  const equipoId = Number(req.params.equipoId);
  const equipo = equipos.find((item) => item.id === equipoId);

  if (!equipo) {
    return res.status(404).json({
      mensaje: "Equipo no encontrado"
    });
  }

  return res.json(equipo.jugadores);
});

// Crear un jugador dentro de un equipo
router.post("/:equipoId/jugadores", (req, res) => {
  const equipoId = Number(req.params.equipoId);
  const equipo = equipos.find((item) => item.id === equipoId);

  if (!equipo) {
    return res.status(404).json({
      mensaje: "Equipo no encontrado"
    });
  }

  const { nombre, posicion } = req.body;

  if (typeof nombre !== "string" || nombre.trim() === "") {
    return res.status(400).json({
      mensaje: "El nombre del jugador es obligatorio"
    });
  }

  if (typeof posicion !== "string" || posicion.trim() === "") {
    return res.status(400).json({
      mensaje: "La posición del jugador es obligatoria"
    });
  }

  const nuevoJugador: Jugador = {
    id: siguienteJugadorId++,
    nombre: nombre.trim(),
    posicion: posicion.trim()
  };

  equipo.jugadores.push(nuevoJugador);

  return res.status(201).json(nuevoJugador);
});

// Obtener un equipo mediante su ID
router.get("/:equipoId", (req, res) => {
  const equipoId = Number(req.params.equipoId);
  const equipo = equipos.find((item) => item.id === equipoId);

  if (!equipo) {
    return res.status(404).json({
      mensaje: "Equipo no encontrado"
    });
  }

  return res.json(equipo);
});

export default router;