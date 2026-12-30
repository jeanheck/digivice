import type { Journal } from "@/state/models";
import type { MapRegion } from "@/shared/types/map-region.type";
import type { MapSector } from "@/shared/types/map-sector.type";
import type { MapTheme, MapThemeRef } from "@/shared/types/map-theme.type";
import { MomentService } from "@/presentation/services/moment.service";
import { MapBossRepository } from "@/presentation/repositories/map-boss.repository";
import { MapDuelIslandRepository } from "@/presentation/repositories/map-duel-island.repository";
import { MapNpcRepository } from "@/presentation/repositories/map-npc.repository";
import { MapRepository } from "@/presentation/repositories/map.repository";
import { MapTamerRepository } from "@/presentation/repositories/map-tamer.repository";
import { CircuitBoardRoutesRepository } from "@/presentation/repositories/circuit-board-routes.repository";
import { SeabedRoutesRepository } from "@/presentation/repositories/seabed-routes.repository";
import type { InnerLocationRaw } from "@/presentation/repositories/tables/raws/map/inner-location.raw";
import {
  isMapEnemyPhaseList,
  type MapWalkingEnemiesRaw,
} from "@/presentation/repositories/tables/raws/map/map.raw";
import type { CoordinatesRaw } from "@/presentation/repositories/tables/raws/quest/coordinates.raw";

export class MapService {
  public static getSeabedEnemies(seabedRoute: number | null): string[] {
    return seabedRoute === null
      ? []
      : SeabedRoutesRepository.getEnemiesByRoute(String(seabedRoute));
  }

  public static getCircuitBoardEnemies(seabedRoute: number | null): string[] {
    return seabedRoute === null
      ? []
      : CircuitBoardRoutesRepository.getEnemiesByRouteValue(seabedRoute);
  }

  public static getWalkingEnemies(mapId: string, lastCompletedMainQuestStep: number): string[] {
    const mapRaw = MapRepository.getMapById(mapId);
    return this.resolvePhasedIds(mapRaw.enemies?.walking ?? [], lastCompletedMainQuestStep);
  }

  public static getBoss(mapId: string, journal: Journal): string[] {
    return MapBossRepository.getByMapId(mapId)
      .filter((mapBossRaw) => MomentService.isActive(mapBossRaw.moment, journal))
      .map((mapBossRaw) => mapBossRaw.id);
  }

  public static getFishingEnemies(mapId: string): string[] {
    return MapRepository.getMapById(mapId).enemies?.fishing ?? [];
  }

  public static getKickingTreeEnemies(mapId: string): string[] {
    return MapRepository.getMapById(mapId).enemies?.kickingTree ?? [];
  }

  public static getMapOpponentIds(mapId: string, lastCompletedMainQuestStep: number): string[] {
    const npcIds = MapNpcRepository.getIdsByMapId(mapId, lastCompletedMainQuestStep);
    const tamerIds = MapTamerRepository.getIdsByMapId(mapId);
    const duelIslandIds = MapDuelIslandRepository.getIdsByMapId(mapId);

    return [...new Set([...npcIds, ...tamerIds, ...duelIslandIds])];
  }

  private static resolvePhasedIds(
    phasedIdsRaw: MapWalkingEnemiesRaw,
    lastCompletedMainQuestStep: number,
  ): string[] {
    if (!isMapEnemyPhaseList(phasedIdsRaw)) {
      return phasedIdsRaw;
    }

    const sortedPhases = [...phasedIdsRaw].sort((firstPhase, secondPhase) => {
      return secondPhase.lastMainQuestStepDone - firstPhase.lastMainQuestStepDone;
    });
    const matchingPhase = sortedPhases.find((phase) => {
      return lastCompletedMainQuestStep >= phase.lastMainQuestStepDone;
    });
    if (matchingPhase === undefined) {
      return [];
    }

    return matchingPhase.ids;
  }

  public static getRegionByMapId(id: string): MapRegion {
    return MapRepository.getMapById(id).region ?? "asukaServer";
  }

  public static getThemeByMapId(id: string): MapThemeRef {
    return MapRepository.getMapById(id).theme ?? "asuka";
  }

  public static getSectorByMapId(id: string): MapSector | null {
    return MapRepository.getMapById(id).sector ?? null;
  }

  public static getServerLabelKeyByMapId(id: string): string {
    return this.getThemeByMapId(id) === "amaterasu"
      ? "map.server.amaterasu"
      : "map.server.asuka";
  }

  public static getSectorLabelKey(sector: MapSector): string {
    return `map.sector.${sector}`;
  }

  public static resolveEffectiveTheme(
    mapId: string,
    previousMapId: string,
    lastConcreteTheme: MapTheme | null = null,
  ): MapTheme {
    const currentTheme = this.getThemeByMapId(mapId);
    if (currentTheme !== "previousMap") {
      return currentTheme;
    }

    const previousTheme = this.getThemeByMapId(previousMapId);
    if (previousTheme !== "previousMap") {
      return previousTheme;
    }

    return lastConcreteTheme ?? "asuka";
  }

  public static getImageNameByMapId(id: string): string | null {
    return MapRepository.getMapById(id).imageName;
  }

  public static getWorldMapImageName(theme: MapThemeRef): string {
    return theme === "amaterasu" ? "Amaterasu" : "Asuka";
  }

  public static getWorldLocation(mapId: string): CoordinatesRaw | undefined {
    return MapRepository.getMapById(mapId).worldLocation;
  }

  public static getInnerLocation(mapId: string): InnerLocationRaw[] {
    return MapRepository.getMapById(mapId).innerLocation ?? [];
  }
}
