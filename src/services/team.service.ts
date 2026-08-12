import {
  equipos,
  generarIdEquipo,
  generarIdJugador,
} from "../localData/team.data.js";
import { Equipo, Jugador } from "../types/team.types.js";
import { Posicion } from "../types/team.types.js";

const MAX_JUGADORES = 14;

export const teamService = {
  crearEquipo(nombre: string): Equipo {
    const equipoExistente = equipos.some(
      (e) => e.nombre.toLowerCase() === nombre.toLowerCase(),
    );

    if (equipoExistente) {
      throw new Error("El equipo ya existe");
    }

    const nuevoEquipo: Equipo = {
      id: generarIdEquipo(),
      nombre,
      jugadores: [],
    };

    equipos.push(nuevoEquipo);
    return nuevoEquipo;
  },

  obtenerEquipos(): Equipo[] {
    return equipos;
  },

  obtenerEquipoPorId(id: string): Equipo {
    const equipo = equipos.find((equipo) => equipo.id === id);
    if (!equipo) {
      throw new Error("Equipo no encontrado");
    }
    return equipo;
  },

  inscribirJugador(
    equipoId: string,
    nombre: string,
    numero: number,
    posicion: Posicion,
  ): Jugador {
    const equipo = this.obtenerEquipoPorId(equipoId);
    if (equipo.jugadores.length >= MAX_JUGADORES) {
      throw new Error("El equipo ya tiene el número máximo de jugadores");
    }

    const numeroOcupado = equipo.jugadores.some((j) => j.numero === numero);
    if (numeroOcupado) {
      throw new Error("El número de jugador ya está ocupado");
    }

    if (!Object.values(Posicion).includes(posicion)) {
      throw new Error("Posición inválida");
    }

    const nuevoJugador: Jugador = {
      id: generarIdJugador(),
      nombre,
      numero,
      posicion,
    };

    equipo.jugadores.push(nuevoJugador);
    return nuevoJugador;
  },

  listarJugadoresPorPosicion(equipoId: string, posicion: Posicion): Jugador[] {
    const equipo = this.obtenerEquipoPorId(equipoId);
    return equipo.jugadores.filter((j) => j.posicion === posicion);
  },

  eliminarJugador(equipoId: string, jugadorId: string): void {
    const equipo = this.obtenerEquipoPorId(equipoId);
    const jugadorIndex = equipo.jugadores.findIndex((j) => j.id === jugadorId);
    if (jugadorIndex === -1) {
      throw new Error("Jugador no encontrado");
    }
    equipo.jugadores.splice(jugadorIndex, 1);
  },
};
