<script setup lang="ts">
defineProps<{
  playing: boolean
  bars?: number
}>()
</script>

<template>
  <div
    class="flex items-end justify-center gap-[3px]"
    :class="playing ? 'opacity-100' : 'opacity-0'"
    aria-hidden="true"
  >
    <span
      v-for="i in bars ?? 4"
      :key="i"
      class="w-[3px] rounded-full bg-current transition-opacity"
      :class="playing ? 'animate-wave' : ''"
      :style="{
        height: `${6 + (i % 3) * 4}px`,
        animationDelay: `${i * 0.14}s`,
      }"
    />
  </div>
</template>
