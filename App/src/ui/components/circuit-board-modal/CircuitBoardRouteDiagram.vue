<script setup lang="ts">
import type {
  CircuitBoardDiagramNodeViewModel,
  CircuitBoardDiagramViewModel,
} from "@/presentation/viewmodels/circuit-board/circuit-board-diagram.viewmodel";

defineProps<{
  diagram: CircuitBoardDiagramViewModel;
}>();

const cellSize = 64;
const entrySize = 64;
const nodeFontFamily = "Exo 2";
const cellFill = "#e0db8e";
const cellTextFill = "#1e40af";
const currentFill = "#fecdd3";
const currentTextFill = "#fb7185";
const entryFill = "#67e8f9";
const edgeStroke = "#06b6d4";
const entryLabelFill = "#1e40af";

function nodeSize(node: CircuitBoardDiagramNodeViewModel): number {
  return node.kind === "entry" ? entrySize : cellSize;
}

function nodeFill(node: CircuitBoardDiagramNodeViewModel): string {
  if (node.isCurrent) {
    return currentFill;
  }

  if (node.kind === "entry") {
    return entryFill;
  }

  return cellFill;
}

function nodeTextFill(node: CircuitBoardDiagramNodeViewModel): string {
  if (node.isCurrent) {
    return currentTextFill;
  }

  return cellTextFill;
}
</script>

<template>
  <div
    class="flex flex-col min-h-0 h-full w-full bg-surface-deep/80 border border-frame/40 rounded overflow-hidden"
  >
    <p class="px-3 py-2 text-[0.65rem] tracking-wider uppercase text-ink-muted border-b border-frame/30">
      {{ diagram.routeLabel }}
    </p>
    <div class="flex-1 min-h-0 overflow-auto custom-scroll flex items-center justify-center p-4">
      <svg
        :viewBox="`0 0 ${diagram.width} ${diagram.height}`"
        class="w-full h-full max-h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <line
          v-for="edge in diagram.edges"
          :key="edge.id"
          :x1="edge.x1"
          :y1="edge.y1"
          :x2="edge.x2"
          :y2="edge.y2"
          :stroke="edgeStroke"
          stroke-width="3"
        />
        <g
          v-for="node in diagram.nodes"
          :key="node.id"
        >
          <rect
            :x="node.x - nodeSize(node) / 2"
            :y="node.y - nodeSize(node) / 2"
            :width="nodeSize(node)"
            :height="nodeSize(node)"
            :fill="nodeFill(node)"
          />
          <text
            v-if="node.kind === 'entry'"
            :x="node.x"
            :y="node.y + 1"
            text-anchor="middle"
            dominant-baseline="middle"
            :fill="nodeTextFill(node)"
            :font-family="nodeFontFamily"
            font-size="20"
            font-weight="bold"
          >
            ↑
          </text>
          <text
            v-else
            :x="node.x"
            :y="node.y + 1"
            text-anchor="middle"
            dominant-baseline="middle"
            :fill="nodeTextFill(node)"
            :font-family="nodeFontFamily"
            font-size="20"
            font-weight="bold"
          >
            {{ node.label }}
          </text>
          <text
            v-if="node.kind === 'entry'"
            :x="node.x"
            :y="node.y + entrySize / 2 + 14"
            text-anchor="middle"
            :fill="entryLabelFill"
            :font-family="nodeFontFamily"
            font-size="11"
            font-weight="bold"
          >
            {{ node.label }}
          </text>
        </g>
      </svg>
    </div>
  </div>
</template>
