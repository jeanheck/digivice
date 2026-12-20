<script setup lang="ts">
import { computed } from "vue";
import type {
  CircuitBoardDiagramEdgeViewModel,
  CircuitBoardDiagramNodeKind,
  CircuitBoardDiagramNodeViewModel,
  CircuitBoardDiagramViewModel,
} from "@/presentation/viewmodels/circuit-board/circuit-board-diagram.viewmodel";
import type { MobiusDesertSpecialAreaTheme } from "@/shared/types/mobius-desert-special-area-theme.type";

const props = defineProps<{
  diagram: CircuitBoardDiagramViewModel;
}>();

const emit = defineEmits<{
  (
    e: "select-node",
    payload: {
      id: string;
      kind: CircuitBoardDiagramNodeKind;
      targetMapId: string;
      routeId: string;
    },
  ): void;
}>();

const cellSizePx = 64;
const cellHalfPx = cellSizePx / 2;
const connectionThicknessPx = 3;
const connectionColorClass = "bg-gray-500";

const entryBackgroundClassByTheme: Record<MobiusDesertSpecialAreaTheme, string> = {
  asuka: "bg-cyan-300",
  amaterasu: "bg-rose-200",
  other: "bg-[#e0db8e]",
};

interface ConnectionBarViewModel {
  id: string;
  left: number;
  top: number;
  width: number;
  angleDeg: number;
}

function nodeBackgroundClass(node: CircuitBoardDiagramNodeViewModel): string {
  if (node.isCurrent) {
    return "bg-green-300";
  }

  if (node.kind === "entry" && node.areaTheme !== null) {
    return entryBackgroundClassByTheme[node.areaTheme];
  }

  return "bg-gray-400";
}

function buildConnectionBar(edge: CircuitBoardDiagramEdgeViewModel): ConnectionBarViewModel | null {
  const deltaX = edge.x2 - edge.x1;
  const deltaY = edge.y2 - edge.y1;
  const distance = Math.hypot(deltaX, deltaY);

  if (distance <= cellSizePx) {
    return null;
  }

  const unitX = deltaX / distance;
  const unitY = deltaY / distance;
  const startX = edge.x1 + unitX * cellHalfPx;
  const startY = edge.y1 + unitY * cellHalfPx;
  const endX = edge.x2 - unitX * cellHalfPx;
  const endY = edge.y2 - unitY * cellHalfPx;
  const length = Math.hypot(endX - startX, endY - startY);

  if (length <= 0) {
    return null;
  }

  const angleDeg = (Math.atan2(endY - startY, endX - startX) * 180) / Math.PI;

  return {
    id: edge.id,
    left: startX,
    top: startY - connectionThicknessPx / 2,
    width: length,
    angleDeg,
  };
}

const connectionBars = computed(() => {
  return props.diagram.edges
    .map((edge) => {
      return buildConnectionBar(edge);
    })
    .filter((bar): bar is ConnectionBarViewModel => {
      return bar !== null;
    });
});

function onNodeClick(node: CircuitBoardDiagramNodeViewModel): void {
  emit("select-node", {
    id: node.id,
    kind: node.kind,
    targetMapId: node.targetMapId,
    routeId: props.diagram.routeId,
  });
}
</script>

<template>
  <div
    class="flex flex-col min-h-0 h-full w-full bg-surface-deep/80 border border-frame/40 rounded overflow-hidden"
  >
    <p class="px-3 py-2 text-[0.65rem] tracking-wider uppercase text-ink-muted border-b border-frame/30">
      {{ diagram.routeLabel }}
    </p>
    <div class="flex-1 min-h-0 overflow-auto custom-scroll p-2">
      <div
        class="relative shrink-0 mx-auto"
        :style="{
          width: `${diagram.width}px`,
          height: `${diagram.height}px`,
        }"
      >
        <div
          v-for="bar in connectionBars"
          :key="bar.id"
          class="absolute"
          :class="connectionColorClass"
          :style="{
            left: `${bar.left}px`,
            top: `${bar.top}px`,
            width: `${bar.width}px`,
            height: `${connectionThicknessPx}px`,
            transform: `rotate(${bar.angleDeg}deg)`,
            transformOrigin: 'left center',
          }"
        />

        <button
          v-for="node in diagram.nodes"
          :key="node.id"
          type="button"
          class="absolute flex items-center justify-center border-0 p-0 cursor-pointer hover:brightness-110 transition-[filter]"
          :class="nodeBackgroundClass(node)"
          :style="{
            left: `${node.x - cellHalfPx}px`,
            top: `${node.y - cellHalfPx}px`,
            width: `${cellSizePx}px`,
            height: `${cellSizePx}px`,
          }"
          @click="onNodeClick(node)"
        >
          <span
            v-if="node.kind === 'entry'"
            class="relative z-10 overflow-hidden px-0.5 text-center font-['Exo_2'] font-bold leading-tight text-[11px] text-gray-800"
          >
            {{ node.label }}
          </span>
        </button>
      </div>
    </div>
  </div>
</template>
