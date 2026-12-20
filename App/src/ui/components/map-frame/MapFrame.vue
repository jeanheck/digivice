<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { MapFrameMaxHeightPx, MapFrameWidthPx } from "@/shared/constants/map-display.constant";
import { useMapFrame } from "@/ui/composables/use-map-frame";
import type { MapFrameSlideViewModel } from "@/presentation/viewmodels/map-frame/map-frame-slide.viewmodel";
import type { MapFramePinViewModel } from "@/presentation/viewmodels/map-frame/map-frame-pin.viewmodel";

const MapFrameDefaultPinWrapperSizePx = 48;
const MapFrameDefaultPinDotSizePx = 16;
const MapFrameDefaultPinLabelVerticalOffsetPx = 40;
const MapFrameDefaultPinLabelVerticalThresholdPercent = 25;
const MapLabelLeftEdgeThresholdPercent = 25;
const MapLabelRightEdgeThresholdPercent = 75;

const props = withDefaults(
  defineProps<{
    slides: MapFrameSlideViewModel[];
    width?: number;
    maxHeight?: number | null;
    pinWrapperSizePx?: number;
    pinDotSizePx?: number;
    pinLabelClass?: string;
    pinLabelVerticalOffsetPx?: number;
    pinLabelVerticalThresholdPercent?: number;
  }>(),
  {
    width: MapFrameWidthPx,
    maxHeight: MapFrameMaxHeightPx,
    pinWrapperSizePx: MapFrameDefaultPinWrapperSizePx,
    pinDotSizePx: MapFrameDefaultPinDotSizePx,
    pinLabelClass: "text-[9px] px-2 py-0.5",
    pinLabelVerticalOffsetPx: MapFrameDefaultPinLabelVerticalOffsetPx,
    pinLabelVerticalThresholdPercent: MapFrameDefaultPinLabelVerticalThresholdPercent,
  },
);

const emit = defineEmits<{
  (e: "pin-click", pinId: string): void;
}>();

const currentSlideIndex = ref(0);

const activeSlide = computed(() => {
  return props.slides[currentSlideIndex.value] ?? null;
});

const showPagination = computed(() => {
  return props.slides.length > 1;
});

const activeImageUrl = computed((): string | null => {
  return activeSlide.value?.imageUrl ?? null;
});

const frameWidth = computed(() => {
  return props.width;
});

const { displayHeight, mapImageFrameStyle, onImageLoad } = useMapFrame(activeImageUrl, frameWidth);

const mapFrameStyle = computed(() => {
  const style: Record<string, string> = {
    width: `${props.width}px`,
  };

  if (props.maxHeight != null) {
    style.maxHeight = `${props.maxHeight}px`;
    style.minHeight = `${Math.min(displayHeight.value, props.maxHeight)}px`;
  }

  return style;
});

const mapFrameOverflowClass = computed(() => {
  if (props.maxHeight != null) {
    return "overflow-y-auto overflow-x-hidden custom-scroll";
  }

  return "overflow-hidden";
});

function getPinLabelHorizontalAnchorClass(coordinateX: number): string {
  if (coordinateX <= MapLabelLeftEdgeThresholdPercent) {
    return "left-1/2 translate-x-0 ml-3";
  }

  if (coordinateX >= MapLabelRightEdgeThresholdPercent) {
    return "left-1/2 -translate-x-full -mr-3";
  }

  return "left-1/2 -translate-x-1/2";
}

function getPinLabelVerticalAnchorStyle(coordinateY: number): Record<string, string> {
  if (coordinateY < props.pinLabelVerticalThresholdPercent) {
    return { top: `${props.pinLabelVerticalOffsetPx}px` };
  }

  return { bottom: `${props.pinLabelVerticalOffsetPx}px` };
}

function hasPinLabel(pin: MapFramePinViewModel): boolean {
  return pin.label != null && pin.label !== "";
}

function isPinClickable(pin: MapFramePinViewModel): boolean {
  return typeof pin.id === "string" && pin.id.length > 0;
}

function onPinClick(pin: MapFramePinViewModel): void {
  if (!isPinClickable(pin) || pin.id === undefined) {
    return;
  }

  emit("pin-click", pin.id);
}

function showPreviousSlide(): void {
  currentSlideIndex.value =
    (currentSlideIndex.value - 1 + props.slides.length) % props.slides.length;
}

function showNextSlide(): void {
  currentSlideIndex.value = (currentSlideIndex.value + 1) % props.slides.length;
}

function selectSlide(slideIndex: number): void {
  currentSlideIndex.value = slideIndex;
}

watch(
  () => props.slides,
  () => {
    currentSlideIndex.value = 0;
  },
);
</script>

<template>
  <div
    v-if="activeSlide"
    class="relative shrink-0 min-h-0 bg-zinc-900 border border-zinc-600 rounded"
    :class="mapFrameOverflowClass"
    :style="mapFrameStyle"
  >
    <div
      v-if="showPagination"
      class="flex items-center justify-center gap-3 px-3 py-2 border-b border-zinc-700 bg-zinc-950/80 z-20"
    >
      <button
        type="button"
        class="w-7 h-7 rounded bg-zinc-800 border border-zinc-600 flex items-center justify-center text-zinc-200 hover:bg-zinc-700 hover:border-zinc-400 hover:text-white transition-all font-bold text-sm"
        @click.prevent="showPreviousSlide"
      >
        &lt;
      </button>

      <div class="flex gap-2 px-3 py-1.5 bg-zinc-800 rounded border border-zinc-600">
        <button
          v-for="(_, slideDotIndex) in slides"
          :key="slideDotIndex"
          type="button"
          class="w-2 h-2 rounded-full transition-all cursor-pointer"
          :class="
            Number(slideDotIndex) === currentSlideIndex
              ? 'bg-white scale-110'
              : 'bg-zinc-600 hover:bg-zinc-400'
          "
          @click.prevent="selectSlide(Number(slideDotIndex))"
        />
      </div>

      <button
        type="button"
        class="w-7 h-7 rounded bg-zinc-800 border border-zinc-600 flex items-center justify-center text-zinc-200 hover:bg-zinc-700 hover:border-zinc-400 hover:text-white transition-all font-bold text-sm"
        @click.prevent="showNextSlide"
      >
        &gt;
      </button>
    </div>

    <div
      class="relative overflow-hidden flex items-center justify-center"
      :style="mapImageFrameStyle"
    >
      <img
        v-if="activeSlide.imageUrl"
        :key="activeSlide.imageUrl"
        :src="activeSlide.imageUrl"
        class="block w-full h-full"
        @load="onImageLoad"
      />

      <div
        v-for="(pin, pinIndex) in activeSlide.pins"
        :key="pinIndex"
        class="absolute z-10 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none"
        :style="{
          left: pin.coordinates.x + '%',
          top: pin.coordinates.y + '%',
          width: pinWrapperSizePx + 'px',
          height: pinWrapperSizePx + 'px',
        }"
      >
        <div
          class="absolute inset-0 rounded-full border border-yellow-400 animate-ping opacity-90 pointer-events-none"
        />
        <div
          class="rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.85)]"
          :class="isPinClickable(pin) ? 'pointer-events-auto cursor-pointer' : 'pointer-events-none'"
          :style="{
            width: pinDotSizePx + 'px',
            height: pinDotSizePx + 'px',
          }"
          @click="onPinClick(pin)"
        />
        <div
          v-if="hasPinLabel(pin)"
          class="absolute w-max whitespace-nowrap text-white drop-shadow bg-zinc-900/95 rounded border border-zinc-500 text-center z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)] leading-tight pointer-events-none"
          :class="[pinLabelClass, getPinLabelHorizontalAnchorClass(pin.coordinates.x)]"
          :style="getPinLabelVerticalAnchorStyle(pin.coordinates.y)"
        >
          {{ pin.label }}
        </div>
      </div>
    </div>
  </div>
</template>
