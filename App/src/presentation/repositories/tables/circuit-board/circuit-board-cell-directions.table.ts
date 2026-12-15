import type { CircuitBoardCellDirectionsRaw } from "@/presentation/repositories/tables/raws/circuit-board/circuit-board-cell-directions.raw";

export type CircuitBoardCellDirectionsTable = Record<
  string,
  Record<string, CircuitBoardCellDirectionsRaw>
>;
