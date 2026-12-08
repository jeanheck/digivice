<script setup lang="ts">
import { ref } from "vue";
import CircuitBoardModal from "@/ui/components/circuit-board-modal/CircuitBoardModal.vue";

const emit = defineEmits<{
  (e: "show-tooltip", event: MouseEvent): void;
  (e: "move-tooltip", event: MouseEvent): void;
  (e: "hide-tooltip"): void;
}>();

const isCircuitBoardModalOpen = ref(false);

function onClick(): void {
  isCircuitBoardModalOpen.value = true;
}

function closeCircuitBoardModal(): void {
  isCircuitBoardModalOpen.value = false;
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
    <span class="font-emoji-color emoji-shadow leading-none">&#x1F50C;</span>
  </button>

  <CircuitBoardModal :is-open="isCircuitBoardModalOpen" @close="closeCircuitBoardModal" />
</template>
