import { DigimonRepository } from "@/presentation/repositories/digimon.repository";
import type { ExperienceProgressBarViewModel } from "@/presentation/viewmodels/party/digimon/profile/experience-progress-bar.viewmodel";

export class ExperienceProgressBarPresenter {
  private static readonly MaxLevel = 99;
  private static readonly MaxLevelLabelKey = "digimon.maxLevel";

  public static getCalculatedExperienceValues(
    digimonId: number,
    level: number,
    experience: number,
  ): ExperienceProgressBarViewModel {
    if (level === this.MaxLevel) {
      return {
        currentValue: 0,
        maxValue: 0,
        percentage: 100,
        labelKey: this.MaxLevelLabelKey,
      };
    }

    const requiredExperienceForNextLevel = DigimonRepository.getRequiredExperienceForLevel(
      digimonId,
      level + 1,
    );
    const requiredExperienceForCurrentLevel = DigimonRepository.getRequiredExperienceForLevel(
      digimonId,
      level,
    );
    const totalRequiredInThisLevel =
      requiredExperienceForNextLevel - requiredExperienceForCurrentLevel;
    const progressInThisLevel = experience - requiredExperienceForCurrentLevel;

    return {
      currentValue: progressInThisLevel,
      maxValue: totalRequiredInThisLevel,
      percentage: Math.calculatePercentage(progressInThisLevel, totalRequiredInThisLevel),
      labelKey: null,
    };
  }
}
