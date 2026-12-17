import { storeLogger } from "@/core/logger/logger";
import { CircuitBoardCellDirectionsRepository } from "@/presentation/repositories/circuit-board-cell-directions.repository";
import { MapService } from "@/presentation/services/map.service";
import { CircuitBoardDirectionDestination } from "@/shared/constants/circuit-board-direction-destination.constant";
import type { MapSector } from "@/shared/types/map-sector.type";
import type {
  CircuitBoardCellDirectionsViewModel,
  CircuitBoardDirectionServer,
  CircuitBoardDirectionServerSummaryViewModel,
} from "@/presentation/viewmodels/circuit-board/circuit-board-cell-directions.viewmodel";

const SectorDisplayOrder: readonly MapSector[] = ["north", "east", "south", "west"];
const ServerDisplayOrder: readonly CircuitBoardDirectionServer[] = ["asuka", "amaterasu"];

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
      up: this.summarizeDirection(directionsRaw.up),
      down: this.summarizeDirection(directionsRaw.down),
      left: this.summarizeDirection(directionsRaw.left),
      right: this.summarizeDirection(directionsRaw.right),
    };
  }

  private static summarizeDirection(
    destinations: string[],
  ): CircuitBoardDirectionServerSummaryViewModel[] {
    const exitIds = destinations.filter((destinationId) => {
      return destinationId !== CircuitBoardDirectionDestination.circuitBoard;
    });

    const sectorsByServer: Record<CircuitBoardDirectionServer, Set<MapSector>> = {
      asuka: new Set(),
      amaterasu: new Set(),
    };
    const exitIdsByServer: Record<CircuitBoardDirectionServer, string[]> = {
      asuka: [],
      amaterasu: [],
    };

    for (const exitId of exitIds) {
      const sector = MapService.getSectorByMapId(exitId);
      if (sector === null) {
        storeLogger.warn(
          `Circuit board exit "${exitId}" has no sector; omitted from direction summary.`,
        );
        continue;
      }

      const server = this.resolveServer(exitId);
      sectorsByServer[server].add(sector);
      exitIdsByServer[server].push(exitId);
    }

    return ServerDisplayOrder.flatMap((server) => {
      const sectors = SectorDisplayOrder.filter((sector) => {
        return sectorsByServer[server].has(sector);
      });

      if (sectors.length === 0) {
        return [];
      }

      return [
        {
          server,
          sectors,
          exitIds: exitIdsByServer[server],
        },
      ];
    });
  }

  private static resolveServer(mapId: string): CircuitBoardDirectionServer {
    return MapService.getThemeByMapId(mapId) === "amaterasu" ? "amaterasu" : "asuka";
  }
}
