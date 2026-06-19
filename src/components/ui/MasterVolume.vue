<script setup lang="ts">
import { Volume2, VolumeX } from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps<{
  modelValue: number
}>()

const emit = defineEmits<{
  'update:modelValue': [value: number]
}>()

const percent = computed(() => Math.round(props.modelValue * 100))

function onInput(event: Event): void {
  const value = Number((event.target as HTMLInputElement).value) / 100
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="glass-panel flex items-center gap-3 p-4 sm:gap-4 sm:p-5">
    <div
      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sound-500/10 text-sound-600 dark:text-sound-400 sm:h-11 sm:w-11"
    >
      <Volume2 v-if="percent > 0" class="h-5 w-5" aria-hidden="true" />
      <VolumeX v-else class="h-5 w-5" aria-hidden="true" />
    </div>
    <div class="min-w-0 flex-1">
      <div class="mb-2 flex items-center justify-between gap-2">
        <span class="text-sm font-semibold">Volumen general</span>
        <span class="shrink-0 rounded-md bg-slate-100 px-2 py-0.5 text-xs tabular-nums font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {{ percent }}%
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        :value="percent"
        class="sound-slider"
        aria-label="Volumen general"
        @input="onInput"
      />
    </div>
  </div>
</template>
