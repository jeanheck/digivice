import { MobiusDesertAreasRepository } from "@/presentation/repositories/mobius-desert-areas.repository";
import { MapService } from "@/presentation/services/map.service";
import { MobiusDesertService } from "@/presentation/services/mobius-desert.service";
import type { DesertAreaViewModel } from "@/presentation/viewmodels/desert/desert-area.viewmodel";
import type { DesertAreasViewModel } from "@/presentation/viewmodels/desert/desert-areas.viewmodel";
import type { MobiusDesertSpecialAreaTheme } from "@/shared/types/mobius-desert-special-area-theme.type";

export class MobiusDesertAreasPresenter {
  public static getSpecialAreaTheme(
    locationId: string,
    previousMapId: string,
  ): MobiusDesertSpecialAreaTheme {
    const theme = MapService.resolveEffectiveTheme(locationId, previousMapId);

    if (theme === "asuka") {
      return "asuka";
    }

    if (theme === "amaterasu") {
      return "amaterasu";
    }

    return "other";
  }

  public static getAreas(locationId: string): DesertAreasViewModel {
    const desertAreas = MobiusDesertAreasRepository.getAll();

    if (MobiusDesertService.getServer(locationId) === "asuka") {
      return desertAreas as DesertAreasViewModel;
    }

    return {
      gridSize: desertAreas.gridSize,
      areas: desertAreas.areas.map((row) => {
        return row.map((area) => {
          if (area.note === undefined) {
            return area as DesertAreaViewModel;
          }

          return {
            label: area.label,
            type: area.type,
          };
        });
      }),
    };
  }

  public static getCurrentAreaLabel(locationId: string, mapVariant: number | null): string | null {
    if (!MobiusDesertService.isMobiusDesertLocation(locationId)) {
      return null;
    }

    const cell = MobiusDesertService.getMobiusDesertArea(locationId, mapVariant);

    if (cell === null) {
      return null;
    }

    return cell.label;
  }

  public static isNoiseDesertFamily(area: DesertAreaViewModel): boolean {
    if (area.type === "noiseDesertS") {
      return true;
    }

    return area.type === "border" && area.label === "noiseDesertS";
  }

  public static shouldDrawRightConnection(
    source: DesertAreaViewModel,
    rightNeighbor: DesertAreaViewModel | null,
  ): boolean {
    if (rightNeighbor === null) {
      return false;
    }

    if (MobiusDesertAreasPresenter.isNoiseDesertFamily(source)) {
      return false;
    }

    if (MobiusDesertAreasPresenter.isNoiseDesertFamily(rightNeighbor)) {
      return false;
    }

    if (source.type === "mirageTower") {
      return rightNeighbor.label === "C1";
    }

    return true;
  }

  public static shouldDrawBottomConnection(
    source: DesertAreaViewModel,
    bottomNeighbor: DesertAreaViewModel | null,
  ): boolean {
    if (bottomNeighbor === null) {
      return false;
    }

    if (source.type === "mirageTower") {
      return false;
    }

    if (bottomNeighbor.type === "mirageTower") {
      return false;
    }

    return true;
  }
}
