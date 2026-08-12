
export enum Posicion {
  COLOCADOR = "Colocador",
  OPUESTO = "Opuesto",
  CENTRAL = "Central",
  RECEPTOR = "Receptor",
  LIBERO = "Líbero",
}

export interface Jugador {
  id: string;
  nombre: string;
  numero: number;
  posicion: Posicion;
}

export interface Equipo {
  id: string;
  nombre: string;
  jugadores: Jugador[];
}
