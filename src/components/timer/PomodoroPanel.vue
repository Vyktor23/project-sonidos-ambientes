<script setup lang="ts">

import { computed } from 'vue'

import { Pause, Play, RotateCcw, Timer } from 'lucide-vue-next'

import { POMODORO_PRESETS, type PomodoroMode } from '@/types/sound'

import { usePomodoro } from '@/composables/usePomodoro'



const {

  mode,

  isRunning,

  completedSessions,

  progress,

  formattedTime,

  modeLabel,

  toggle,

  reset,

  setMode,

} = usePomodoro()



const modes = computed(() =>

  (Object.keys(POMODORO_PRESETS) as PomodoroMode[]).map((key) => ({

    key,

    ...POMODORO_PRESETS[key],

  }))

)



const ringStyle = computed(() => ({

  background: `conic-gradient(#14b8a6 ${progress}%, rgba(148, 163, 184, 0.15) ${progress}%)`,

}))

</script>



<template>

  <section class="glass-panel overflow-hidden" aria-label="Temporizador Pomodoro">

    <div class="border-b border-slate-200/50 px-4 py-4 dark:border-slate-700/40 sm:px-6 sm:py-5">

      <div class="flex items-center gap-3">

        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-sound-500/10 text-sound-600 dark:text-sound-400">

          <Timer class="h-5 w-5" aria-hidden="true" />

        </div>

        <div>

          <h2 class="font-display text-lg font-semibold">Modo enfoque</h2>

          <p class="text-sm text-slate-500 dark:text-slate-400">Temporizador integrado</p>

        </div>

      </div>

    </div>



    <div class="flex flex-col items-center px-4 py-6 sm:px-6 sm:py-8">

      <div

        class="relative mb-6 flex h-40 w-40 items-center justify-center rounded-full p-[3px] sm:h-44 sm:w-44"

        :style="ringStyle"

      >

        <div

          class="flex h-full w-full flex-col items-center justify-center rounded-full bg-white/95 dark:bg-slate-900/95"

        >

          <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-sound-600 dark:text-sound-400 sm:text-xs">

            {{ modeLabel }}

          </span>

          <span class="font-display text-4xl font-bold tabular-nums tracking-tight sm:text-[2.75rem]">

            {{ formattedTime }}

          </span>

          <span class="mt-1.5 text-center text-[11px] text-slate-500 dark:text-slate-400">

            {{ completedSessions }} sesión{{ completedSessions === 1 ? '' : 'es' }}

          </span>

        </div>

      </div>



      <div class="mb-6 grid w-full grid-cols-3 gap-2">

        <button

          v-for="item in modes"

          :key="item.key"

          type="button"

          class="rounded-xl px-2 py-2 text-center text-xs font-medium transition active:scale-95 sm:py-2.5 sm:text-sm"

          :class="

            mode === item.key

              ? 'bg-sound-500 text-white shadow-md shadow-sound-500/30'

              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'

          "

          @click="setMode(item.key)"

        >

          <span class="block font-semibold">{{ item.label }}</span>

          <span class="block text-[10px] opacity-80 sm:text-xs">{{ item.minutes }} min</span>

        </button>

      </div>



      <div class="flex items-center gap-4">

        <button

          type="button"

          class="flex h-14 w-14 items-center justify-center rounded-2xl bg-sound-500 text-white shadow-lg shadow-sound-500/35 transition hover:bg-sound-600 active:scale-95"

          :aria-label="isRunning ? 'Pausar temporizador' : 'Iniciar temporizador'"

          @click="toggle"

        >

          <Pause v-if="isRunning" class="h-6 w-6" />

          <Play v-else class="h-6 w-6 translate-x-0.5" />

        </button>

        <button

          type="button"

          class="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-sound-300 hover:text-sound-600 active:scale-95 dark:border-slate-700 dark:hover:border-sound-600 dark:hover:text-sound-400"

          aria-label="Reiniciar temporizador"

          @click="reset"

        >

          <RotateCcw class="h-4 w-4" />

        </button>

      </div>

    </div>

  </section>

</template>

