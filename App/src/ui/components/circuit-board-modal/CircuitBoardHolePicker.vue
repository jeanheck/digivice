<script setup lang="ts">
import type { CircuitBoardHoleViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-hole.viewmodel";

defineProps<{
  holes: CircuitBoardHoleViewModel[];
  selectedEntryId: string | null;
}>();

const emit = defineEmits<{
  (e: "select", entryId: string): void;
}>();
</script>

<template>
  <div class="flex flex-col gap-2 p-4 h-full min-h-0">
    <p class="text-[0.65rem] tracking-wider uppercase text-ink-muted">
      {{ $t("circuitBoard.pickHole") }}
    </p>
    <button
      v-for="hole in holes"
      :key="hole.entryId"
      type="button"
      class="text-left px-3 py-2 text-xs border border-frame/40 rounded transition-colors"
      :class="
        selectedEntryId === hole.entryId
          ? 'bg-accent/25 text-ink border-accent/60'
          : 'bg-surface/40 text-accent-bright hover:bg-accent/15'
      "
      @click="emit('select', hole.entryId)"
    >
      <span class="block">{{ hole.label }}</span>
      <span class="block text-[0.65rem] text-ink-muted mt-0.5">
        {{ $t("circuitBoard.routeLabel", { route: String(hole.routeValue) }) }}
      </span>
    </button>
  </div>
</template>
