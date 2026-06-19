<script setup lang="ts">
import { computed } from 'vue'
import { Square } from 'lucide-vue-next'
import AppHeader from '@/components/layout/AppHeader.vue'
import SoundGrid from '@/components/sounds/SoundGrid.vue'
import PomodoroPanel from '@/components/timer/PomodoroPanel.vue'
import MasterVolume from '@/components/ui/MasterVolume.vue'
import ActiveMixBar from '@/components/ui/ActiveMixBar.vue'
import { useSounds } from '@/composables/useSounds'

const {
  masterVolume,
  playingCount,
  activeCategories,
  activeMix,
  isPlaying,
  getVolume,
  toggleSound,
  setSoundVolume,
  setMasterVolume,
  stopAll,
} = useSounds()

const ambientClass = computed(() => {
  const ids = activeCategories.value
  if (ids.length === 0) {
    return 'from-slate-100/80 via-white/40 to-teal-50/60 dark:from-slate-950 dark:via-slate-900/80 dark:to-teal-950/40'
  }
  if (ids.some((id) => ['rain', 'ocean'].includes(id))) {
    return 'from-sky-400/25 via-cyan-300/15 to-indigo-400/20 dark:from-sky-900/30 dark:via-cyan-900/20 dark:to-indigo-900/25'
  }
  if (ids.some((id) => ['fire', 'cafe'].includes(id))) {
    return 'from-orange-400/25 via-amber-300/15 to-rose-400/15 dark:from-orange-900/25 dark:via-amber-900/15 dark:to-rose-900/20'
  }
  if (ids.some((id) => ['forest', 'wind'].includes(id))) {
    return 'from-emerald-400/25 via-green-300/15 to-teal-400/20 dark:from-emerald-900/25 dark:via-green-900/15 dark:to-teal-900/20'
  }
  if (ids.includes('night')) {
    return 'from-indigo-500/30 via-violet-400/15 to-slate-800/25 dark:from-indigo-950/50 dark:via-violet-950/30 dark:to-slate-950/40'
  }
  return 'from-sound-400/20 via-teal-300/15 to-cyan-400/20 dark:from-sound-900/25 dark:via-teal-900/15 dark:to-cyan-900/20'
})
</script>

<template>
  <div class="relative min-h-screen overflow-x-hidden">
    <div
      class="pointer-events-none fixed inset-0 bg-gradient-to-br transition-all duration-[1.5s] ease-out"
      :class="ambientClass"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none fixed -left-20 top-0 h-[min(50vh,320px)] w-[min(50vw,320px)] rounded-full bg-sound-400/15 blur-3xl animate-pulse-soft"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none fixed -right-16 bottom-0 h-[min(45vh,280px)] w-[min(45vw,280px)] rounded-full bg-teal-400/10 blur-3xl animate-float"
      aria-hidden="true"
    />

    <div class="relative mx-auto w-full max-w-7xl px-3 py-5 sm:px-5 sm:py-8 lg:px-8 lg:py-10">
      <AppHeader :playing-count="playingCount" />

      <div class="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:items-start lg:gap-6 xl:gap-8">
        <div class="flex min-w-0 flex-col gap-4 animate-fade-in sm:gap-5">
          <ActiveMixBar :items="activeMix" />

          <MasterVolume
            :model-value="masterVolume"
            @update:model-value="setMasterVolume"
          />

          <SoundGrid
            :is-playing="isPlaying"
            :get-volume="getVolume"
            @toggle="toggleSound"
            @volume-change="(id, vol) => setSoundVolume(id, vol)"
          />

          <button
            v-if="playingCount > 0"
            type="button"
            class="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200/80 bg-red-50/80 py-3.5 text-sm font-medium text-red-600 transition hover:bg-red-100 active:scale-[0.99] dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-950/50"
            @click="stopAll"
          >
            <Square class="h-4 w-4" />
            Detener todos los sonidos
          </button>
        </div>

        <aside class="animate-fade-in lg:sticky lg:top-6">
          <PomodoroPanel />
        </aside>
      </div>

      <footer class="mt-10 border-t border-slate-200/50 pt-6 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-500 sm:mt-14">
        <p>Ambientes para concentrarte · Proyecto Educativo · Uso gratuito</p>
      </footer>
    </div>
  </div>
</template>
