
import { Equipo } from "../types/team.types.js";

export const equipos: Equipo[] = [];

let equipoCounter = 1;
let jugadorCounter = 1;

export const generarIdEquipo = (): string => `equipo-${equipoCounter++}`;
export const generarIdJugador = (): string => `jugador-${jugadorCounter++}`;
