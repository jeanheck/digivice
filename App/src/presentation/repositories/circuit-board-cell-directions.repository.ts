import CircuitBoardCellDirectionsJson from "@/data/game/circuit-board/circuit-board-cell-directions.json";
import type { CircuitBoardCellDirectionsRaw } from "./tables/raws/circuit-board/circuit-board-cell-directions.raw";
import type { CircuitBoardCellDirectionsTable } from "./tables/circuit-board/circuit-board-cell-directions.table";

export class CircuitBoardCellDirectionsRepository {
  private static readonly table = CircuitBoardCellDirectionsJson as CircuitBoardCellDirectionsTable;

  public static getByRouteAndLocation(
    routeValue: string,
    locationKey: string,
  ): CircuitBoardCellDirectionsRaw | null {
    return this.table[routeValue]?.[locationKey] ?? null;
  }
}
