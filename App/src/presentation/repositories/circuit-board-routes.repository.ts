import CircuitBoardRoutesJson from "@/data/game/circuit-board/circuit-board-routes.json";
import type {
  CircuitBoardRouteRaw,
  CircuitBoardRoutesRaw,
} from "@/presentation/repositories/tables/raws/circuit-board/circuit-board-route.raw";

export class CircuitBoardRoutesRepository {
  private static readonly table = CircuitBoardRoutesJson as CircuitBoardRoutesRaw;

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

  public static getEnemiesByRouteValue(routeValue: number): string[] {
    return this.getByRouteValue(routeValue)?.enemies.walking ?? [];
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
