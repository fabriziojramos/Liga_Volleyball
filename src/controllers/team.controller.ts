
import { Request, Response } from "express";
import { teamService } from "../services/team.service.js";
import { Posicion } from "../types/team.types.js";

export const teamController = {
  crearEquipo(req: Request, res: Response) {
    try {
      const { nombre } = req.body;

      if (!nombre) {
        return res
          .status(400)
          .json({ error: "El nombre del equipo es requerido" });
      }

      const equipo = teamService.crearEquipo(nombre);
      return res.status(201).json(equipo);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  },

  obtenerEquipos(_req: Request, res: Response) {
    const equipos = teamService.obtenerEquipos();
    return res.status(200).json(equipos);
  },

  obtenerEquipoPorId(req: Request, res: Response) {
    try {
      const { id } = req.params as { id: string };
      const equipo = teamService.obtenerEquipoPorId(id);
      return res.status(200).json(equipo);
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  },

  inscribirJugador(req: Request, res: Response) {
    try {
      const { id } = req.params as { id: string };
      const { nombre, numero, posicion } = req.body;

      if (!nombre || numero === undefined || !posicion) {
        return res.status(400).json({
          error: "nombre, numero y posicion son requeridos",
        });
      }

      const jugador = teamService.inscribirJugador(
        id,
        nombre,
        Number(numero),
        posicion as Posicion,
      );
      return res.status(201).json(jugador);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  },

  listarJugadoresPorPosicion(req: Request, res: Response) {
    try {
      const { id } = req.params as { id: string };
      const { posicion } = req.query;

      if (!posicion) {
        return res
          .status(400)
          .json({ error: "El query param 'posicion' es requerido" });
      }

      const jugadores = teamService.listarJugadoresPorPosicion(
        id,
        posicion as Posicion,
      );
      return res.status(200).json(jugadores);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  },

  eliminarJugador(req: Request, res: Response) {
    try {
      const { id, jugadorId } = req.params as { id: string; jugadorId: string };
      teamService.eliminarJugador(id, jugadorId);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  },
};
