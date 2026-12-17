<script setup lang="ts">
import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import Tooltip from "@/ui/components/tooltip/Tooltip.vue";
import { CircuitBoardMapPresenter } from "@/presentation/presenters/map/circuit-board-map.presenter";
import { useTooltipPosition } from "@/ui/composables/use-tooltip-position";
import type { CircuitBoardDirectionServerSummaryViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-cell-directions.viewmodel";

const props = defineProps<{
  seabedRoute: number | null;
  mapVariant: number | null;
  locationId: string;
}>();

const { t } = useI18n();
const {
  show: tooltipShow,
  x: tooltipX,
  y: tooltipY,
  showAt,
  move,
  hide,
} = useTooltipPosition();

const tooltipTitle = ref("");
const tooltipExitIds = ref<string[]>([]);

const cellDirections = computed(() => {
  return CircuitBoardMapPresenter.getCellDirections(
    props.seabedRoute,
    props.locationId,
    props.mapVariant,
  );
});

const upSummaries = computed(() => {
  return cellDirections.value?.up ?? [];
});

const downSummaries = computed(() => {
  return cellDirections.value?.down ?? [];
});

const leftSummaries = computed(() => {
  return cellDirections.value?.left ?? [];
});

const rightSummaries = computed(() => {
  return cellDirections.value?.right ?? [];
});

const hasUp = computed(() => {
  return upSummaries.value.length > 0;
});

const hasDown = computed(() => {
  return downSummaries.value.length > 0;
});

const hasLeft = computed(() => {
  return leftSummaries.value.length > 0;
});

const hasRight = computed(() => {
  return rightSummaries.value.length > 0;
});

const hasAnyDirection = computed(() => {
  return hasUp.value || hasDown.value || hasLeft.value || hasRight.value;
});

function formatServerSummary(summary: CircuitBoardDirectionServerSummaryViewModel): string {
  const serverName = t(`map.server.${summary.server}`);
  const sectorLetters = summary.sectors
    .map((sector) => {
      return t(`map.sectorLetter.${sector}`);
    })
    .join(", ");

  return `${serverName} (${sectorLetters})`;
}

function showSummaryTooltip(
  event: MouseEvent,
  summary: CircuitBoardDirectionServerSummaryViewModel,
): void {
  tooltipTitle.value = formatServerSummary(summary);
  tooltipExitIds.value = summary.exitIds;
  showAt(event, { placement: "below", align: "right" });
}

function moveSummaryTooltip(event: MouseEvent): void {
  move(event, "below");
}

function hideSummaryTooltip(): void {
  hide();
  tooltipTitle.value = "";
  tooltipExitIds.value = [];
}
</script>

<template>
  <div v-if="hasAnyDirection" class="w-full flex justify-center shrink-0 px-0.5">
    <div class="map-info-panel flex flex-col gap-5">
      <div v-if="hasUp" class="flex items-center justify-end gap-1.5 w-full">
        <div class="flex flex-col text-[9px] text-ink text-right leading-tight min-w-0">
          <span
            v-for="summary in upSummaries"
            :key="`up-${summary.server}`"
            class="font-bold cursor-default"
            @mouseenter="showSummaryTooltip($event, summary)"
            @mousemove="moveSummaryTooltip"
            @mouseleave="hideSummaryTooltip"
          >
            {{ formatServerSummary(summary) }}
          </span>
        </div>
        <span
          class="font-emoji text-accent-bright inline-flex leading-none text-[1.1rem] -translate-y-0.5"
          >&#x2B06;</span
        >
      </div>

      <div v-if="hasLeft" class="flex items-center gap-1.5 w-full">
        <span
          class="font-emoji text-accent-bright inline-flex leading-none text-[1.1rem] -translate-y-0.5"
          >&#x2B05;</span
        >
        <div class="flex flex-col text-[9px] text-ink text-left leading-tight min-w-0">
          <span
            v-for="summary in leftSummaries"
            :key="`left-${summary.server}`"
            class="font-bold cursor-default"
            @mouseenter="showSummaryTooltip($event, summary)"
            @mousemove="moveSummaryTooltip"
            @mouseleave="hideSummaryTooltip"
          >
            {{ formatServerSummary(summary) }}
          </span>
        </div>
      </div>

      <div v-if="hasRight" class="flex items-center justify-end gap-1.5 w-full">
        <div class="flex flex-col text-[9px] text-ink text-right leading-tight min-w-0">
          <span
            v-for="summary in rightSummaries"
            :key="`right-${summary.server}`"
            class="font-bold cursor-default"
            @mouseenter="showSummaryTooltip($event, summary)"
            @mousemove="moveSummaryTooltip"
            @mouseleave="hideSummaryTooltip"
          >
            {{ formatServerSummary(summary) }}
          </span>
        </div>
        <span
          class="font-emoji text-accent-bright inline-flex leading-none text-[1.1rem] -translate-y-0.5"
          >&#x27A1;</span
        >
      </div>

      <div v-if="hasDown" class="flex items-center justify-end gap-1.5 w-full">
        <div class="flex flex-col text-[9px] text-ink text-right leading-tight min-w-0">
          <span
            v-for="summary in downSummaries"
            :key="`down-${summary.server}`"
            class="font-bold cursor-default"
            @mouseenter="showSummaryTooltip($event, summary)"
            @mousemove="moveSummaryTooltip"
            @mouseleave="hideSummaryTooltip"
          >
            {{ formatServerSummary(summary) }}
          </span>
        </div>
        <span
          class="font-emoji text-accent-bright inline-flex leading-none text-[1.1rem] -translate-y-0.5"
          >&#x2B07;</span
        >
      </div>
    </div>
  </div>

  <Tooltip
    :show="tooltipShow"
    :x="tooltipX"
    :y="tooltipY"
    :title="tooltipTitle"
    placement="below"
    horizontal-align="right"
  >
    <div class="flex flex-col gap-0.5 text-gray-100 text-xs leading-relaxed shadow-black shadow-text">
      <span v-for="exitId in tooltipExitIds" :key="exitId">{{ $t(`map.${exitId}`) }}</span>
    </div>
  </Tooltip>
</template>
