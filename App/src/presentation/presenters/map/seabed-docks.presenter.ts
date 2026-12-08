import { ImageCatalog } from "@/ui/catalogs/image.catalog";
import { SeabedDirectionConverter } from "@/presentation/presenters/converter/seabed-direction.converter";
import { SeabedDirectionsRepository } from "@/presentation/repositories/seabed-direction.repository";
import { MapService } from "@/presentation/services/map.service";
import type { SeabedDirectionViewModel } from "@/presentation/viewmodels/seabed-modal/seabed-direction.viewmodel";

export class SeabedDocksPresenter {
  public static getWorldMapImageUrl(mapId: string, previousMapId: string): string | null {
    const worldImageName =
      MapService.resolveEffectiveTheme(mapId, previousMapId) === "amaterasu"
        ? "Amaterasu"
        : "Asuka";

    return ImageCatalog.getLocationImageUrl(worldImageName);
  }

  public static getRoutes(): SeabedDirectionViewModel[] {
    const seabedDirectionsTable = SeabedDirectionsRepository.getAll();

    return Object.entries(seabedDirectionsTable).map(([routeId, seabedDirectionRaw]) => {
      return SeabedDirectionConverter.convert(routeId, seabedDirectionRaw);
    });
  }
}
