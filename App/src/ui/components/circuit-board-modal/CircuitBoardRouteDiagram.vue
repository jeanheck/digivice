<script setup lang="ts">
import type { CircuitBoardDiagramViewModel } from "@/presentation/viewmodels/circuit-board/circuit-board-diagram.viewmodel";

defineProps<{
  diagram: CircuitBoardDiagramViewModel;
}>();

const cellSize = 44;
const entrySize = 48;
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
          stroke="var(--color-frame)"
          stroke-width="2"
        />
        <g
          v-for="node in diagram.nodes"
          :key="node.id"
        >
          <rect
            :x="node.x - (node.kind === 'entry' ? entrySize : cellSize) / 2"
            :y="node.y - (node.kind === 'entry' ? entrySize : cellSize) / 2"
            :width="node.kind === 'entry' ? entrySize : cellSize"
            :height="node.kind === 'entry' ? entrySize : cellSize"
            :fill="
              node.isCurrent
                ? 'color-mix(in srgb, var(--color-highlight) 40%, var(--color-surface))'
                : 'var(--color-panel)'
            "
            :stroke="
              node.isCurrent
                ? 'var(--color-highlight-bright)'
                : node.kind === 'entry'
                  ? 'var(--color-accent)'
                  : 'var(--color-frame)'
            "
            :stroke-width="node.isCurrent ? 3 : 2"
            rx="2"
          />
          <text
            v-if="node.kind === 'entry'"
            :x="node.x"
            :y="node.y + 1"
            text-anchor="middle"
            dominant-baseline="middle"
            fill="var(--color-ink)"
            font-size="16"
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
            fill="var(--color-ink)"
            font-size="9"
          >
            {{ node.label }}
          </text>
          <text
            v-if="node.kind === 'entry'"
            :x="node.x"
            :y="node.y + entrySize / 2 + 11"
            text-anchor="middle"
            fill="var(--color-ink-muted)"
            font-size="7"
          >
            {{ node.label }}
          </text>
        </g>
      </svg>
    </div>
  </div>
</template>
