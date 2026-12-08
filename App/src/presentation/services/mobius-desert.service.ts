import { MobiusDesertAreasMapRepository } from "@/presentation/repositories/mobius-desert-areas-map.repository";
import { MapService } from "@/presentation/services/map.service";
import type { DesertAreaMapCellViewModel } from "@/presentation/viewmodels/desert/desert-area-map-cell.viewmodel";
import type { MobiusDesertAreaType } from "@/shared/types/mobius-desert-area-type.type";

type MobiusDesertServer = "asuka" | "amaterasu";

const CanonicalByServerMapId: Record<string, string> = {
  "02C1": "0258",
  "02C2": "0259",
};

const ServerMapIdByCanonical: Record<string, Record<MobiusDesertServer, string>> = {
  "0258": {
    asuka: "0258",
    amaterasu: "02C1",
  },
  "0259": {
    asuka: "0259",
    amaterasu: "02C2",
  },
};

const BorderLocationIdByType: Partial<
  Record<MobiusDesertAreaType, Record<MobiusDesertServer, string>>
> = {
  noiseDesertS: {
    asuka: "0257",
    amaterasu: "02C0",
  },
  mirageTower: {
    asuka: "025A",
    amaterasu: "02C3",
  },
};

export class MobiusDesertService {
  public static isMobiusDesertLocation(locationId: string): boolean {
    return MapService.getRegionByMapId(locationId) === "mobiusDesert";
  }

  public static getServer(locationId: string): MobiusDesertServer {
    return MapService.getThemeByMapId(locationId) === "amaterasu" ? "amaterasu" : "asuka";
  }

  public static toCanonicalMapId(locationId: string): string {
    return CanonicalByServerMapId[locationId] ?? locationId;
  }

  public static toServerMapId(canonicalLocationId: string, locationId: string): string {
    const server = MobiusDesertService.getServer(locationId);
    return ServerMapIdByCanonical[canonicalLocationId]?.[server] ?? canonicalLocationId;
  }

  public static getBorderLocationId(
    areaType: MobiusDesertAreaType,
    locationId: string,
  ): string | null {
    const server = MobiusDesertService.getServer(locationId);
    return BorderLocationIdByType[areaType]?.[server] ?? null;
  }

  public static getMobiusDesertArea(
    locationId: string,
    mapVariant: number | null,
  ): DesertAreaMapCellViewModel | null {
    if (mapVariant === null) {
      return null;
    }

    const cellRaw = MobiusDesertAreasMapRepository.getMobiusDesertArea(
      MobiusDesertService.toCanonicalMapId(locationId),
      String(mapVariant),
    );

    if (cellRaw === null) {
      return null;
    }

    return cellRaw as DesertAreaMapCellViewModel;
  }
}
