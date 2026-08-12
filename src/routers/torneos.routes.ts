import { Router } from "express";
import {
  arbitros,
  torneos,
  type Partido,
  type Torneo
} from "../data/liga.js";

const router = Router();

let siguienteTorneoId = 1;
let siguientePartidoId = 1;

function mostrarPartido(partido: Partido) {
  const arbitro = arbitros.find(
    (item) => item.id === partido.arbitroId
  );

  return {
    ...partido,
    arbitro: arbitro ?? null
  };
}

// Consultar todos los torneos
router.get("/", (_req, res) => {
  const respuesta = torneos.map((torneo) => ({
    ...torneo,
    partidos: torneo.partidos.map(mostrarPartido)
  }));

  res.json(respuesta);
});

// Inscribir un torneo
router.post("/", (req, res) => {
  const { nombre } = req.body;

  if (typeof nombre !== "string" || nombre.trim() === "") {
    return res.status(400).json({
      mensaje: "El nombre del torneo es obligatorio"
    });
  }

  const nuevoTorneo: Torneo = {
    id: siguienteTorneoId++,
    nombre: nombre.trim(),
    partidos: []
  };

  torneos.push(nuevoTorneo);

  return res.status(201).json(nuevoTorneo);
});

// Consultar los partidos de un torneo
router.get("/:torneoId/partidos", (req, res) => {
  const torneoId = Number(req.params.torneoId);
  const torneo = torneos.find((item) => item.id === torneoId);

  if (!torneo) {
    return res.status(404).json({
      mensaje: "Torneo no encontrado"
    });
  }

  return res.json(torneo.partidos.map(mostrarPartido));
});

// Crear un partido dentro de un torneo
router.post("/:torneoId/partidos", (req, res) => {
  const torneoId = Number(req.params.torneoId);
  const torneo = torneos.find((item) => item.id === torneoId);

  if (!torneo) {
    return res.status(404).json({
      mensaje: "Torneo no encontrado"
    });
  }

  const {
    equipoLocal,
    equipoVisitante,
    arbitroId,
    duracionMinutos
  } = req.body;

  if (
    typeof equipoLocal !== "string" ||
    equipoLocal.trim() === "" ||
    typeof equipoVisitante !== "string" ||
    equipoVisitante.trim() === ""
  ) {
    return res.status(400).json({
      mensaje: "Debe indicar los dos equipos"
    });
  }

  if (
    equipoLocal.trim().toLowerCase() ===
    equipoVisitante.trim().toLowerCase()
  ) {
    return res.status(400).json({
      mensaje: "Un equipo no puede jugar contra sí mismo"
    });
  }

  const idArbitro = Number(arbitroId);
  const arbitroExiste = arbitros.some(
    (arbitro) => arbitro.id === idArbitro
  );

  if (!arbitroExiste) {
    return res.status(400).json({
      mensaje: "El árbitro indicado no está inscrito"
    });
  }

  const duracion = Number(duracionMinutos);

  if (!Number.isFinite(duracion) || duracion <= 0) {
    return res.status(400).json({
      mensaje: "La duración debe ser mayor que cero"
    });
  }

  const nuevoPartido: Partido = {
    id: siguientePartidoId++,
    equipoLocal: equipoLocal.trim(),
    equipoVisitante: equipoVisitante.trim(),
    arbitroId: idArbitro,
    duracionMinutos: duracion
  };

  torneo.partidos.push(nuevoPartido);

  return res.status(201).json(mostrarPartido(nuevoPartido));
});

// Consultar un torneo
router.get("/:torneoId", (req, res) => {
  const torneoId = Number(req.params.torneoId);
  const torneo = torneos.find((item) => item.id === torneoId);

  if (!torneo) {
    return res.status(404).json({
      mensaje: "Torneo no encontrado"
    });
  }

  return res.json({
    ...torneo,
    partidos: torneo.partidos.map(mostrarPartido)
  });
});

export default router;