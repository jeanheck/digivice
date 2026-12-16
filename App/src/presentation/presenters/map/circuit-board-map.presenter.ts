import { CircuitBoardCellDirectionsRepository } from "@/presentation/repositories/circuit-board-cell-directions.repository";
import { MapService } from "@/presentation/services/map.service";
import { CircuitBoardDirectionDestination } from "@/shared/constants/circuit-board-direction-destination.constant";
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

    return {
      up: this.filterExitDestinations(directionsRaw.up),
      down: this.filterExitDestinations(directionsRaw.down),
      left: this.filterExitDestinations(directionsRaw.left),
      right: this.filterExitDestinations(directionsRaw.right),
    };
  }

  private static filterExitDestinations(destinations: string[]): string[] {
    return destinations.filter((destinationId) => {
      return destinationId !== CircuitBoardDirectionDestination.circuitBoard;
    });
  }
}
