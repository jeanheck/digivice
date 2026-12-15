<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { CircuitBoardDirectionDestination } from "@/shared/constants/circuit-board-direction-destination.constant";
import { CircuitBoardMapPresenter } from "@/presentation/presenters/map/circuit-board-map.presenter";

const props = defineProps<{
  seabedRoute: number | null;
  mapVariant: number | null;
  locationId: string;
}>();

const { t } = useI18n();

const cellDirections = computed(() => {
  return CircuitBoardMapPresenter.getCellDirections(
    props.seabedRoute,
    props.locationId,
    props.mapVariant,
  );
});

const upDestinations = computed(() => {
  return cellDirections.value?.up ?? [];
});

const downDestinations = computed(() => {
  return cellDirections.value?.down ?? [];
});

const leftDestinations = computed(() => {
  return cellDirections.value?.left ?? [];
});

const rightDestinations = computed(() => {
  return cellDirections.value?.right ?? [];
});

const hasUp = computed(() => {
  return upDestinations.value.length > 0;
});

const hasDown = computed(() => {
  return downDestinations.value.length > 0;
});

const hasLeft = computed(() => {
  return leftDestinations.value.length > 0;
});

const hasRight = computed(() => {
  return rightDestinations.value.length > 0;
});

const hasAnyDirection = computed(() => {
  return hasUp.value || hasDown.value || hasLeft.value || hasRight.value;
});

function getDestinationName(destinationId: string): string {
  if (destinationId === CircuitBoardDirectionDestination.circuitBoard) {
    return t("circuitBoard.title");
  }

  return t(`map.${destinationId}`);
}
</script>

<template>
  <div v-if="hasAnyDirection" class="w-full flex justify-center shrink-0 px-0.5">
    <div class="map-info-panel flex flex-col gap-5">
      <div v-if="hasUp" class="flex items-start justify-center gap-3 w-full">
        <div class="flex flex-1 flex-col items-center gap-0.5 min-w-0">
          <span
            class="font-emoji text-accent-bright inline-flex leading-none text-[1.1rem] -translate-y-0.5"
            >&#x2B06;</span
          >
          <div class="flex flex-col text-[9px] text-ink text-center leading-tight min-w-0">
            <span v-for="(destinationId, index) in upDestinations" :key="index">{{
              getDestinationName(destinationId)
            }}</span>
          </div>
        </div>
      </div>

      <div v-if="hasLeft" class="flex items-center gap-1.5 w-full">
        <span
          class="font-emoji text-accent-bright inline-flex leading-none text-[1.1rem] -translate-y-0.5"
          >&#x2B05;</span
        >
        <div class="flex flex-col text-[9px] text-ink text-left leading-tight min-w-0">
          <span v-for="(destinationId, index) in leftDestinations" :key="index">{{
            getDestinationName(destinationId)
          }}</span>
        </div>
      </div>

      <div v-if="hasRight" class="flex items-center justify-end gap-1.5 w-full">
        <div class="flex flex-col text-[9px] text-ink text-right leading-tight min-w-0">
          <span v-for="(destinationId, index) in rightDestinations" :key="index">{{
            getDestinationName(destinationId)
          }}</span>
        </div>
        <span
          class="font-emoji text-accent-bright inline-flex leading-none text-[1.1rem] -translate-y-0.5"
          >&#x27A1;</span
        >
      </div>

      <div v-if="hasDown" class="flex items-start justify-center gap-3 w-full">
        <div class="flex flex-1 flex-col items-center gap-0.5 min-w-0">
          <span
            class="font-emoji text-accent-bright inline-flex leading-none text-[1.1rem] -translate-y-0.5"
            >&#x2B07;</span
          >
          <div class="flex flex-col text-[9px] text-ink text-center leading-tight min-w-0">
            <span v-for="(destinationId, index) in downDestinations" :key="index">{{
              getDestinationName(destinationId)
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
