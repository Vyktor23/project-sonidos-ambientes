<script setup lang="ts">
import { computed } from 'vue'
import type { SoundCategory } from '@/types/sound'
import { Pause, Play } from 'lucide-vue-next'
import AudioVisualizer from '@/components/ui/AudioVisualizer.vue'

const props = defineProps<{
  category: SoundCategory
  playing: boolean
  volume: number
}>()

const emit = defineEmits<{
  toggle: []
  volumeChange: [value: number]
}>()

const volumePercent = computed(() => Math.round(props.volume * 100))
</script>

<template>
  <article
    class="sound-card flex flex-col rounded-2xl border transition-all duration-300"
    :class="
      playing
        ? `border-transparent bg-gradient-to-br ${category.accent} shadow-lg ring-1 ${category.ring}`
        : 'border-slate-200/70 bg-white/70 hover:border-sound-300/40 hover:shadow-md dark:border-slate-700/60 dark:bg-slate-900/50 dark:hover:border-sound-600/30'
    "
  >
    <div class="flex items-center gap-3 p-4 sm:p-5">
      <div
        class="relative flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl transition-colors sm:h-16 sm:w-16"
        :class="playing ? category.iconBg : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'"
      >
        <component
          :is="category.icon"
          class="h-6 w-6 transition-opacity sm:h-7 sm:w-7"
          :class="playing ? 'opacity-35' : 'opacity-100'"
          aria-hidden="true"
        />
        <div class="absolute inset-x-0 bottom-2 flex justify-center text-sound-500 dark:text-sound-400">
          <AudioVisualizer :playing="playing" :bars="4" />
        </div>
      </div>

      <div class="min-w-0 flex-1">
        <div class="flex items-start justify-between gap-2">
          <div class="min-w-0">
            <h3 class="font-display text-base font-semibold sm:text-lg">{{ category.name }}</h3>
            <p class="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
              {{ category.description }}
            </p>
            <p
              v-if="playing"
              class="mt-1.5 flex items-center gap-1.5 text-[11px] font-medium text-sound-700 dark:text-sound-300"
            >
              <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-sound-500" />
              Sesión continua · cambia al terminar cada pista
            </p>
          </div>

          <button
            type="button"
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all active:scale-95"
            :class="
              playing
                ? 'bg-sound-500 text-white shadow-md shadow-sound-500/35 hover:bg-sound-600'
                : 'bg-slate-100 text-slate-600 hover:bg-sound-100 hover:text-sound-600 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-sound-900/50 dark:hover:text-sound-400'
            "
            :aria-label="playing ? `Pausar ${category.name}` : `Reproducir ${category.name}`"
            :aria-pressed="playing"
            @click="emit('toggle')"
          >
            <Pause v-if="playing" class="h-4 w-4" />
            <Play v-else class="h-4 w-4 translate-x-0.5" />
          </button>
        </div>
      </div>
    </div>

    <div class="border-t border-slate-200/50 px-4 py-3 dark:border-slate-700/40 sm:px-5 sm:py-4">
      <div class="flex items-center gap-3">
        <label :for="`vol-${category.id}`" class="shrink-0 text-xs font-medium text-slate-500 dark:text-slate-400">
          Vol.
        </label>
        <input
          :id="`vol-${category.id}`"
          type="range"
          min="0"
          max="100"
          :value="volumePercent"
          class="sound-slider min-w-0 flex-1"
          :aria-label="`Volumen de ${category.name}`"
          @input="emit('volumeChange', Number(($event.target as HTMLInputElement).value) / 100)"
        />
        <span class="w-9 shrink-0 text-right text-xs tabular-nums text-slate-500 dark:text-slate-400">
          {{ volumePercent }}%
        </span>
      </div>
    </div>
  </article>
</template>
