import { MapId } from "@/shared/constants/map-id.constant";
import type { Quest } from "@/state/models";
import { QuestRepository } from "@/presentation/repositories/quest.repository";
import { MapService } from "@/presentation/services/map.service";
import { QuestService } from "@/presentation/services/quest.service";

export class LocationEncounterHelper {
  private static readonly FishingPoleQuestId = "fishingPole";
  private static readonly TreeBootsQuestId = "treeBoots";

  public static isSewersSafeZone(locationId: string, previousMapId: string): boolean {
    if (locationId === MapId.asukaSewers) {
      return previousMapId === MapId.undergroundPath;
    }

    if (locationId === MapId.amaterasuSewers) {
      return previousMapId === MapId.amaterasuUndergroundPath;
    }

    return false;
  }

  public static resolveWalkingIds(
    locationId: string,
    mainQuest: Quest,
    previousMapId: string,
  ): string[] {
    if (this.isSewersSafeZone(locationId, previousMapId)) {
      return [];
    }

    const lastCompletedMainQuestStep = QuestService.getLastCompletedMainQuestStep(mainQuest);
    return MapService.getWalkingEnemies(locationId, lastCompletedMainQuestStep);
  }

  public static resolveFishingIds(locationId: string, sideQuests: Quest[]): string[] {
    const fishingPoleQuest = sideQuests.find((quest) => {
      return quest.id === this.FishingPoleQuestId;
    });
    const fishingPoleRaw = QuestRepository.getSideQuestsRaw().find((questRaw) => {
      return questRaw.id === this.FishingPoleQuestId;
    });

    if (
      fishingPoleRaw === undefined ||
      !QuestService.isQuestCompleted(fishingPoleQuest, fishingPoleRaw)
    ) {
      return [];
    }

    return MapService.getFishingEnemies(locationId);
  }

  public static resolveKickingTreeIds(locationId: string, sideQuests: Quest[]): string[] {
    const treeBootsQuest = sideQuests.find((quest) => {
      return quest.id === this.TreeBootsQuestId;
    });
    const treeBootsRaw = QuestRepository.getSideQuestsRaw().find((questRaw) => {
      return questRaw.id === this.TreeBootsQuestId;
    });

    if (
      treeBootsRaw === undefined ||
      !QuestService.isQuestCompleted(treeBootsQuest, treeBootsRaw)
    ) {
      return [];
    }

    return MapService.getKickingTreeEnemies(locationId);
  }
}
