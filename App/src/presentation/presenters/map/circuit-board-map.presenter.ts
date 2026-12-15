import { CircuitBoardCellDirectionsRepository } from "@/presentation/repositories/circuit-board-cell-directions.repository";
import { MapService } from "@/presentation/services/map.service";
import type { CircuitBoardCellDirectionsViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-cell-directions.viewmodel";

export class CircuitBoardMapPresenter {
  public static getEnemyIds(seabedRoute: number | null): string[] {
    return MapService.getCircuitBoardEnemies(seabedRoute);
  }

  public static getCellDirections(
    seabedRoute: number | null,
    locationId: string,
    mapVariant: number | null,
  ): CircuitBoardCellDirectionsViewModel | null {
    if (seabedRoute === null || mapVariant === null) {
      return null;
    }

    const locationKey = `${locationId}-${mapVariant}`;
    const directionsRaw = CircuitBoardCellDirectionsRepository.getByRouteAndLocation(
      String(seabedRoute),
      locationKey,
    );

    if (directionsRaw === null) {
      return null;
    }

    return directionsRaw as CircuitBoardCellDirectionsViewModel;
  }
}
