<script setup lang="ts">
defineProps<{
  messageKey: string;
}>();
</script>

<template>
  <div class="flex flex-1 items-center justify-center p-8 h-full">
    <p class="text-accent/60 text-sm tracking-widest text-center animate-pulse max-w-sm">
      {{ $t(messageKey) }}
    </p>
  </div>
</template>
