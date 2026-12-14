<script setup lang="ts">
import { computed, ref } from "vue";
import MobiusDesertModal from "@/ui/components/mobius-desert-modal/MobiusDesertModal.vue";
import { MobiusDesertButtonPresenter } from "@/presentation/presenters/footer/mobius-desert-button.presenter";
import { useGameState } from "@/ui/composables/use-game-state";

const emit = defineEmits<{
  (e: "show-tooltip", event: MouseEvent): void;
  (e: "move-tooltip", event: MouseEvent): void;
  (e: "hide-tooltip"): void;
}>();

const gameState = useGameState();
const isMobiusDesertModalOpen = ref(false);

const locationViewModel = computed(() => {
  return MobiusDesertButtonPresenter.getLocation(
    gameState.value.player.mapId,
    gameState.value.journal,
  );
});

const mapVariant = computed(() => {
  return gameState.value.player.mapVariant;
});

const previousMapId = computed(() => {
  return gameState.value.player.previousMapId;
});

function onClick(): void {
  isMobiusDesertModalOpen.value = true;
}

function closeMobiusDesertModal(): void {
  isMobiusDesertModalOpen.value = false;
}

function onMouseEnter(event: MouseEvent): void {
  emit("show-tooltip", event);
}

function onMouseMove(event: MouseEvent): void {
  emit("move-tooltip", event);
}

function onMouseLeave(): void {
  emit("hide-tooltip");
}
</script>

<template>
  <button
    type="button"
    class="inline-flex items-center justify-center leading-none text-[1.2rem] -translate-y-px cursor-pointer hover:opacity-100 opacity-90 transition-opacity"
    @click="onClick"
    @mouseenter="onMouseEnter"
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
  >
    <span class="font-emoji-color emoji-shadow leading-none">&#x1F335;</span>
  </button>

  <MobiusDesertModal
    :is-open="isMobiusDesertModalOpen"
    :location="locationViewModel"
    :map-variant="mapVariant"
    :previous-map-id="previousMapId"
    @close="closeMobiusDesertModal"
  />
</template>
