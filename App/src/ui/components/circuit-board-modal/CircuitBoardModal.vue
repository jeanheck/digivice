<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import Modal from "@/ui/components/modal/Modal.vue";
import SearchBar from "@/ui/components/search/SearchBar.vue";
import MapFrame from "@/ui/components/map-frame/MapFrame.vue";
import CircuitBoardRouteDiagram from "@/ui/components/circuit-board-modal/CircuitBoardRouteDiagram.vue";
import CircuitBoardHolePicker from "@/ui/components/circuit-board-modal/CircuitBoardHolePicker.vue";
import CircuitBoardDetailMessage from "@/ui/components/circuit-board-modal/CircuitBoardDetailMessage.vue";
import { CircuitBoardModalPresenter } from "@/presentation/presenters/circuit-board-modal/circuit-board-modal.presenter";
import { CircuitBoardRoutesMockRepository } from "@/presentation/repositories/circuit-board-routes-mock.repository";
import { useGameState } from "@/ui/composables/use-game-state";
import { MapFrameWidthPx } from "@/shared/constants/map-display.constant";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "close"): void;
}>();

const gameState = useGameState();
const { t } = useI18n();

const isModalOpen = computed(() => {
  return props.isOpen;
});

type NavigationKind = "default" | "map" | "route";

const navigationKind = ref<NavigationKind>("default");
const selectedSearchId = ref<string | null>(null);
const selectedSearchKind = ref<"location" | undefined>(undefined);
const selectedEntryId = ref<string | null>(null);

function translateMap(mapId: string): string {
  return t(`map.${mapId}`);
}

function resetToCurrentLocation(): void {
  navigationKind.value = "default";
  selectedSearchId.value = null;
  selectedSearchKind.value = undefined;
  selectedEntryId.value = null;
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

const viewModel = computed(() => {
  const player = gameState.value.player;

  if (navigationKind.value === "map" && selectedSearchId.value !== null) {
    return CircuitBoardModalPresenter.getSearchMapViewModel(
      selectedSearchId.value,
      player.mapId,
      player.mapVariant,
      player.seabedRoute,
      selectedEntryId.value,
      translateMap,
      t,
    );
  }

  if (navigationKind.value === "route" && selectedSearchId.value !== null) {
    return CircuitBoardModalPresenter.getSearchRouteViewModel(
      selectedSearchId.value,
      player.mapId,
      player.mapVariant,
      player.seabedRoute,
      translateMap,
      t,
    );
  }

  return CircuitBoardModalPresenter.getDefaultViewModel(
    player.mapId,
    player.mapVariant,
    player.seabedRoute,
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

const showHolePicker = computed(() => {
  return (
    viewModel.value.holes.length > 1 &&
    viewModel.value.rightDiagram === null &&
    viewModel.value.rightMessageKey === null
  );
});

function onSearchSelect(payload: { id: string }): void {
  const isRoute = CircuitBoardRoutesMockRepository.getById(payload.id) !== undefined;
  navigationKind.value = isRoute ? "route" : "map";
  selectedSearchId.value = payload.id;
  selectedSearchKind.value = "location";
  selectedEntryId.value = null;
}

function onSelectHole(entryId: string): void {
  selectedEntryId.value = entryId;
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
          <span class="ml-2 text-[0.65rem] tracking-wider text-zinc-300 font-normal">
            {{ $t("circuitBoard.pocBadge") }}
          </span>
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
          class="shrink-0 px-3 py-1 text-[0.65rem] tracking-wider uppercase border border-zinc-500 rounded text-zinc-200 hover:bg-zinc-700/60 transition-colors"
          @click="resetToCurrentLocation"
        >
          {{ $t("circuitBoard.currentLocation") }}
        </button>
      </div>
    </template>

    <div class="flex flex-1 min-h-0 h-full w-full p-4 gap-4">
      <div class="flex-1 min-w-0 min-h-0 flex items-stretch justify-center">
        <MapFrame
          v-if="leftMapSlides.length > 0"
          :slides="leftMapSlides"
        />
        <CircuitBoardRouteDiagram
          v-else-if="viewModel.leftDiagram !== null"
          :diagram="viewModel.leftDiagram"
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
        <CircuitBoardHolePicker
          v-if="showHolePicker"
          :holes="viewModel.holes"
          :selected-entry-id="viewModel.selectedEntryId"
          @select="onSelectHole"
        />
        <CircuitBoardRouteDiagram
          v-else-if="viewModel.rightDiagram !== null"
          :diagram="viewModel.rightDiagram"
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
</template>
