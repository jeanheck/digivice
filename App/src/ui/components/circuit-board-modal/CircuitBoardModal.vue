<script setup lang="ts">
import { computed, ref, shallowRef, watch } from "vue";
import { useI18n } from "vue-i18n";
import Modal from "@/ui/components/modal/Modal.vue";
import SearchBar from "@/ui/components/search/SearchBar.vue";
import MapFrame from "@/ui/components/map-frame/MapFrame.vue";
import Tooltip from "@/ui/components/tooltip/Tooltip.vue";
import CircuitBoardRouteDiagram from "@/ui/components/circuit-board-modal/CircuitBoardRouteDiagram.vue";
import CircuitBoardDetailMessage from "@/ui/components/circuit-board-modal/CircuitBoardDetailMessage.vue";
import { CircuitBoardModalPresenter } from "@/presentation/presenters/circuit-board-modal/circuit-board-modal.presenter";
import { CircuitBoardRoutesRepository } from "@/presentation/repositories/circuit-board-routes.repository";
import type { CircuitBoardDiagramNodeKind } from "@/presentation/viewmodels/circuit-board/circuit-board-diagram.viewmodel";
import { useGameState } from "@/ui/composables/use-game-state";
import { useTooltipPosition } from "@/ui/composables/use-tooltip-position";
import { MapFrameWidthPx } from "@/shared/constants/map-display.constant";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const gameState = useGameState();
const { t } = useI18n();
const {
  show: tooltipShow,
  x: tooltipX,
  y: tooltipY,
  showAt,
  move,
  hide,
} = useTooltipPosition();

const isModalOpen = computed(() => {
  return props.isOpen;
});

type NavigationKind = "default" | "map" | "route";

const navigationKind = ref<NavigationKind>("default");
const selectedSearchId = ref<string | null>(null);
const selectedSearchKind = ref<"location" | undefined>(undefined);
const selectedEntryId = ref<string | null>(null);
const selectedCellMapId = ref<string | null>(null);
const tooltipTitle = ref("");

function translateMap(mapId: string): string {
  return t(`map.${mapId}`);
}

function resetToCurrentLocation(): void {
  navigationKind.value = "default";
  selectedSearchId.value = null;
  selectedSearchKind.value = undefined;
  selectedEntryId.value = null;
  selectedCellMapId.value = null;
}

function showCurrentLocationTooltip(event: MouseEvent): void {
  tooltipTitle.value = t("circuitBoard.currentLocationTooltip");
  showAt(event, { placement: "below", align: "left" });
}

function moveCurrentLocationTooltip(event: MouseEvent): void {
  move(event, "below");
}

function hideCurrentLocationTooltip(): void {
  hide();
  tooltipTitle.value = "";
}

watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      resetToCurrentLocation();
    }
  },
  { immediate: true },
);

const searchItems = computed(() => {
  return CircuitBoardModalPresenter.getSearchItems(translateMap, t);
});

const playerLocation = shallowRef(
  CircuitBoardModalPresenter.resolvePlayerLocation(gameState.value.player, null),
);

watch(
  () => {
    const player = gameState.value.player;
    return [player.mapId, player.mapVariant, player.seabedRoute];
  },
  () => {
    playerLocation.value = CircuitBoardModalPresenter.resolvePlayerLocation(
      gameState.value.player,
      playerLocation.value,
    );
  },
);

const viewModel = computed(() => {
  const location = playerLocation.value;

  if (navigationKind.value === "map" && selectedSearchId.value !== null) {
    return CircuitBoardModalPresenter.getSearchMapViewModel(
      selectedSearchId.value,
      location.mapId,
      location.mapVariant,
      location.seabedRoute,
      selectedEntryId.value,
      translateMap,
      t,
    );
  }

  if (navigationKind.value === "route" && selectedSearchId.value !== null) {
    return CircuitBoardModalPresenter.getSearchRouteViewModel(
      selectedSearchId.value,
      location.mapId,
      location.mapVariant,
      location.seabedRoute,
      selectedCellMapId.value,
      translateMap,
      t,
    );
  }

  return CircuitBoardModalPresenter.getDefaultViewModel(
    location.mapId,
    location.mapVariant,
    location.seabedRoute,
    selectedEntryId.value,
    translateMap,
    t,
  );
});

const leftMapSlides = computed(() => {
  return viewModel.value.leftMapSlide !== null ? [viewModel.value.leftMapSlide] : [];
});

const rightMapSlides = computed(() => {
  return viewModel.value.rightMapSlide !== null ? [viewModel.value.rightMapSlide] : [];
});

const showPickHoleHint = computed(() => {
  return (
    viewModel.value.holes.length > 1 &&
    viewModel.value.rightDiagram === null &&
    viewModel.value.rightMessageKey === null
  );
});

function onSearchSelect(payload: { id: string }): void {
  const isRoute = CircuitBoardRoutesRepository.getById(payload.id) !== undefined;
  navigationKind.value = isRoute ? "route" : "map";
  selectedSearchId.value = payload.id;
  selectedSearchKind.value = "location";
  selectedEntryId.value = null;
  selectedCellMapId.value = null;
}

function onSelectHole(entryId: string): void {
  selectedEntryId.value = entryId;
  selectedCellMapId.value = null;
}

function onSelectDiagramNode(payload: {
  id: string;
  kind: CircuitBoardDiagramNodeKind;
  targetMapId: string;
  routeId: string;
}): void {
  if (payload.kind === "cell") {
    navigationKind.value = "route";
    selectedSearchId.value = payload.routeId;
    selectedSearchKind.value = "location";
    selectedEntryId.value = null;
    selectedCellMapId.value = payload.targetMapId;
    return;
  }

  navigationKind.value = "map";
  selectedSearchId.value = payload.targetMapId;
  selectedSearchKind.value = "location";
  selectedEntryId.value = payload.id;
  selectedCellMapId.value = null;
}

function closeModal(): void {
  emit("close");
}
</script>

<template>
  <Modal
    :is-open="isModalOpen"
    max-width="max-w-[1300px]"
    max-height="h-[650px] max-h-[650px]"
    panel-class="w-[1300px]"
    @close="closeModal"
  >
    <template #header>
      <div class="flex items-center gap-4 flex-1 min-w-0">
        <h2 class="text-white font-bold tracking-widest drop-shadow whitespace-nowrap shrink-0">
          {{ $t("circuitBoard.title") }}
        </h2>

        <SearchBar
          :items="searchItems"
          :selected-id="selectedSearchId ?? undefined"
          :selected-kind="selectedSearchKind"
          :placeholder="$t('circuitBoard.searchPlaceholder')"
          :no-results-label="$t('circuitBoard.noResults')"
          @select="onSearchSelect"
        />

        <button
          type="button"
          class="shrink-0 inline-flex items-center justify-center leading-none text-[1.2rem] cursor-pointer hover:opacity-100 opacity-90 transition-opacity"
          @click="resetToCurrentLocation"
          @mouseenter="showCurrentLocationTooltip"
          @mousemove="moveCurrentLocationTooltip"
          @mouseleave="hideCurrentLocationTooltip"
        >
          <span class="font-emoji-color emoji-shadow leading-none">&#x1F4CC;</span>
        </button>
      </div>
    </template>

    <div class="flex flex-1 min-h-0 h-full w-full p-4 gap-4">
      <div class="flex-1 min-w-0 min-h-0 flex items-stretch justify-center">
        <MapFrame
          v-if="leftMapSlides.length > 0"
          :slides="leftMapSlides"
          @pin-click="onSelectHole"
        />
        <CircuitBoardRouteDiagram
          v-else-if="viewModel.leftDiagram !== null"
          :diagram="viewModel.leftDiagram"
          @select-node="onSelectDiagramNode"
        />
        <CircuitBoardDetailMessage
          v-else-if="viewModel.rightMessageKey !== null"
          :message-key="viewModel.rightMessageKey"
        />
        <CircuitBoardDetailMessage
          v-else
          message-key="circuitBoard.selectSomething"
        />
      </div>

      <div
        class="flex-1 min-w-0 min-h-0 flex items-stretch justify-center border border-frame/30 rounded bg-surface/20"
        :style="{ minWidth: `${Math.min(MapFrameWidthPx, 420)}px` }"
      >
        <CircuitBoardDetailMessage
          v-if="showPickHoleHint"
          message-key="circuitBoard.pickHole"
        />
        <CircuitBoardRouteDiagram
          v-else-if="viewModel.rightDiagram !== null"
          :diagram="viewModel.rightDiagram"
          @select-node="onSelectDiagramNode"
        />
        <MapFrame
          v-else-if="rightMapSlides.length > 0"
          :slides="rightMapSlides"
        />
        <CircuitBoardDetailMessage
          v-else-if="viewModel.rightMessageKey !== null"
          :message-key="viewModel.rightMessageKey"
        />
        <CircuitBoardDetailMessage
          v-else
          message-key="circuitBoard.detailPlaceholder"
        />
      </div>
    </div>
  </Modal>

  <Tooltip
    :show="tooltipShow"
    :x="tooltipX"
    :y="tooltipY"
    :title="tooltipTitle"
    placement="below"
    horizontal-align="left"
  />
</template>
