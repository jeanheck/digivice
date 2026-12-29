<script setup lang="ts">
defineProps<{
  currentValue: number;
  maxValue: number;
  progressPercentage: number;
  barColorClass: string;
  transitionDurationClass: string;
  fillExtraClass?: string;
  trackExtraClass?: string;
  label?: string;
}>();

const emit = defineEmits<{
  showTooltip: [event: MouseEvent];
  moveTooltip: [event: MouseEvent];
  hideTooltip: [];
}>();
</script>

<template>
  <div
    class="relative w-full h-6 bg-surface-deep rounded overflow-hidden shadow-inner flex items-center justify-center border-2 border-[#00154a] cursor-help"
    :class="trackExtraClass"
    @mouseenter="emit('showTooltip', $event)"
    @mousemove="emit('moveTooltip', $event)"
    @mouseleave="emit('hideTooltip')"
  >
    <div
      class="absolute left-0 top-0 h-full transition-all bg-opacity-90"
      :class="[barColorClass, transitionDurationClass, fillExtraClass]"
      :style="{ width: `${progressPercentage}%` }"
    ></div>

    <span
      class="relative z-10 text-[12px] font-bold font-chakra-petch text-white text-outline-black px-1 tracking-wider"
    >
      {{ label ?? `${currentValue} / ${maxValue}` }}
    </span>
  </div>
</template>
