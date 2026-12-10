import CircuitBoardRoutesMockJson from "@/data/game/circuit-board/circuit-board-routes.mock.json";
import type {
  CircuitBoardRouteRaw,
  CircuitBoardRoutesMockRaw,
} from "@/presentation/repositories/tables/raws/circuit-board/circuit-board-route.mock.raw";

export class CircuitBoardRoutesMockRepository {
  private static readonly table = CircuitBoardRoutesMockJson as CircuitBoardRoutesMockRaw;

  public static getAll(): CircuitBoardRouteRaw[] {
    return this.table.routes;
  }

  public static getById(routeId: string): CircuitBoardRouteRaw | undefined {
    return this.table.routes.find((route) => {
      return route.id === routeId;
    });
  }

  public static getByRouteValue(routeValue: number): CircuitBoardRouteRaw | undefined {
    return this.table.routes.find((route) => {
      return route.routeValue === routeValue;
    });
  }

  public static getEntriesForSurfaceMap(surfaceMapId: string) {
    return this.getAll().flatMap((route) => {
      return route.entries
        .filter((entry) => {
          return entry.surfaceMapId === surfaceMapId;
        })
        .map((entry) => {
          return { route, entry };
        });
    });
  }
}
