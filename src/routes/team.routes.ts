import { Router } from "express";
import { teamController } from "../controllers/team.controller.js";

const router = Router();

router.post("/equipos", teamController.crearEquipo);
router.get("/equipos", teamController.obtenerEquipos);
router.get("/equipos/:id", teamController.obtenerEquipoPorId);

router.post("/equipos/:id/jugadores", teamController.inscribirJugador);
router.get("/equipos/:id/jugadores", teamController.listarJugadoresPorPosicion);
router.delete(
  "/equipos/:id/jugadores/:jugadorId",
  teamController.eliminarJugador,
);

export default router;
