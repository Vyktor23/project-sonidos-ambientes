<script setup lang="ts">
import { SOUND_CATEGORIES } from '@/types/sound'
import SoundCard from './SoundCard.vue'

defineProps<{
  isPlaying: (id: string) => boolean
  getVolume: (id: string) => number
}>()

const emit = defineEmits<{
  toggle: [id: string]
  volumeChange: [id: string, value: number]
}>()
</script>

<template>
  <section aria-label="Sonidos ambientales" class="glass-panel overflow-hidden">
    <div class="border-b border-slate-200/50 px-4 py-4 dark:border-slate-700/40 sm:px-6 sm:py-5">
      <h2 class="font-display text-lg font-semibold sm:text-xl">Ambientes</h2>
      <p class="mt-1 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
        Ocho categorías con pistas largas. Al finalizar una, pasa suavemente a otra de la misma familia.
      </p>
    </div>

    <div class="grid grid-cols-1 gap-3 p-3 sm:grid-cols-2 sm:gap-4 sm:p-4">
      <SoundCard
        v-for="category in SOUND_CATEGORIES"
        :key="category.id"
        :category="category"
        :playing="isPlaying(category.id)"
        :volume="getVolume(category.id)"
        @toggle="emit('toggle', category.id)"
        @volume-change="emit('volumeChange', category.id, $event)"
      />
    </div>
  </section>
</template>
