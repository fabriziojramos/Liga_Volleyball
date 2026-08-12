export interface Arbitro {
  id: number;
  nombre: string;
}

export interface Partido {
  id: number;
  equipoLocal: string;
  equipoVisitante: string;
  arbitroId: number;
  duracionMinutos: number;
}

export interface Torneo {
  id: number;
  nombre: string;
  partidos: Partido[];
}

export const arbitros: Arbitro[] = [];
export const torneos: Torneo[] = [];
