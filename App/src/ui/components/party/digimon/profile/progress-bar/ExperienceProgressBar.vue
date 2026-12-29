<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import ProgressBar from "@/ui/components/party/digimon/profile/progress-bar/ProgressBar.vue";
import { ExperienceProgressBarPresenter } from "@/presentation/presenters/party/digimon/profile/progress-bar/experience-progress-bar.presenter";

const props = defineProps<{
  digimonId: number;
  level: number;
  experience: number;
}>();

const emit = defineEmits<{
  showTooltip: [event: MouseEvent];
  moveTooltip: [event: MouseEvent];
  hideTooltip: [];
}>();

const { t } = useI18n();

const progressBarViewModel = computed(() => {
  return ExperienceProgressBarPresenter.getCalculatedExperienceValues(
    props.digimonId,
    props.level,
    props.experience,
  );
});

const label = computed(() => {
  const labelKey = progressBarViewModel.value.labelKey;

  if (labelKey === null) {
    return undefined;
  }

  return t(labelKey);
});
</script>

<template>
  <ProgressBar
    :current-value="progressBarViewModel.currentValue"
    :max-value="progressBarViewModel.maxValue"
    :progressPercentage="progressBarViewModel.percentage"
    :label="label"
    bar-color-class="bg-linear-to-r from-orange-600 to-yellow-500"
    transition-duration-class="duration-500"
    @show-tooltip="emit('showTooltip', $event)"
    @move-tooltip="emit('moveTooltip', $event)"
    @hide-tooltip="emit('hideTooltip')"
  />
</template>
