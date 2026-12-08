import { ImageCatalog } from "@/ui/catalogs/image.catalog";
import { MobiusDesertAreasMapRepository } from "@/presentation/repositories/mobius-desert-areas-map.repository";
import { MapService } from "@/presentation/services/map.service";
import { MobiusDesertService } from "@/presentation/services/mobius-desert.service";
import type { DesertAreaDetailsViewModel } from "@/presentation/viewmodels/desert/desert-area-details.viewmodel";
import type { DesertAreaViewModel } from "@/presentation/viewmodels/desert/desert-area.viewmodel";

export class MobiusDesertAreaDetailsPresenter {
  public static getAreaDetails(
    area: DesertAreaViewModel | null,
    locationId: string,
  ): DesertAreaDetailsViewModel | null {
    if (area === null) {
      return null;
    }

    if (area.type === "noiseDesertS" || area.type === "mirageTower") {
      const borderLocationId = MobiusDesertService.getBorderLocationId(area.type, locationId);
      if (borderLocationId === null) {
        return null;
      }

      return {
        locationId: null,
        imageUrl: ImageCatalog.getLocationImageUrl(
          MapService.getImageNameByMapId(borderLocationId),
        ),
        coordinates: null,
      };
    }

    if (area.type !== "normal") {
      return null;
    }

    const areaRaw = MobiusDesertAreasMapRepository.findByLabel(area.label);

    if (areaRaw === null) {
      return null;
    }

    const serverLocationId = MobiusDesertService.toServerMapId(areaRaw.locationId, locationId);

    return {
      locationId: serverLocationId,
      imageUrl: ImageCatalog.getLocationImageUrl(MapService.getImageNameByMapId(serverLocationId)),
      coordinates: areaRaw.cell.coordinates ?? null,
    };
  }
}
