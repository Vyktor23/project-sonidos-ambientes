<script setup lang="ts">

import { Moon, Sun, Waves } from 'lucide-vue-next'

import { useTheme } from '@/composables/useTheme'



defineProps<{

  playingCount: number

}>()



const { toggleTema, esOscuro } = useTheme()

</script>



<template>

  <header class="animate-fade-in mb-6 sm:mb-8">

    <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

      <div class="flex items-center gap-3 sm:gap-4">

        <div

          class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sound-500 to-teal-600 text-white shadow-lg shadow-sound-500/30 sm:h-14 sm:w-14"

        >

          <Waves class="h-6 w-6" aria-hidden="true" />

        </div>

        <div class="min-w-0">

          <h1 class="font-display text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">

            Clari<span class="bg-gradient-to-r from-sound-500 to-teal-500 bg-clip-text text-transparent">Sounds</span>

          </h1>

          <p class="mt-0.5 text-sm text-slate-500 dark:text-slate-400 sm:text-base">

            Mezcla ambientes, elige variantes y enfócate

          </p>

        </div>

      </div>



      <div class="flex items-center gap-2 self-start sm:self-auto sm:gap-3">

        <span

          v-if="playingCount > 0"

          class="inline-flex items-center gap-1.5 rounded-full border border-sound-200/80 bg-sound-50/80 px-3 py-1.5 text-xs font-semibold text-sound-700 dark:border-sound-800 dark:bg-sound-950/50 dark:text-sound-300"

        >

          <span class="h-2 w-2 animate-pulse rounded-full bg-sound-500" aria-hidden="true" />

          {{ playingCount }} activo{{ playingCount === 1 ? '' : 's' }}

        </span>

        <button

          type="button"

          class="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 backdrop-blur transition hover:border-sound-300 hover:text-sound-600 active:scale-95 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-sound-600 dark:hover:text-sound-400"

          :aria-label="esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"

          @click="toggleTema"

        >

          <Sun v-if="esOscuro" class="h-4 w-4" />

          <Moon v-else class="h-4 w-4" />

        </button>

      </div>

    </div>

  </header>

</template>

