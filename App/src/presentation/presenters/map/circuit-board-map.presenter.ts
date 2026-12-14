import { MapService } from "@/presentation/services/map.service";

export class CircuitBoardMapPresenter {
  public static getEnemyIds(seabedRoute: number | null): string[] {
    return MapService.getCircuitBoardEnemies(seabedRoute);
  }
}
