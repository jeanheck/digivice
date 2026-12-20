export interface CircuitBoardCoordinatesRaw {
  x: number;
  y: number;
}

export interface CircuitBoardCellRaw {
  id: string;
  mapId: string;
  mapVariant: number;
  label?: string;
  x: number;
  y: number;
}

export interface CircuitBoardEntryRaw {
  id: string;
  surfaceMapId: string;
  routeCellId: string;
  pin: CircuitBoardCoordinatesRaw;
  x: number;
  y: number;
}

export interface CircuitBoardEdgeRaw {
  from: string;
  to: string;
}

export interface CircuitBoardRouteEnemiesRaw {
  walking?: string[];
}

export interface CircuitBoardRouteRaw {
  id: string;
  routeValue: number;
  labelKey: string;
  enemies: CircuitBoardRouteEnemiesRaw;
  cells: CircuitBoardCellRaw[];
  entries: CircuitBoardEntryRaw[];
  edges: CircuitBoardEdgeRaw[];
}

export interface CircuitBoardRoutesRaw {
  routes: CircuitBoardRouteRaw[];
}
