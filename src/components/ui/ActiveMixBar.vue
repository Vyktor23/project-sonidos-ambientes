<script setup lang="ts">
import { Music2 } from 'lucide-vue-next'

defineProps<{
  items: { categoryId: string; categoryName: string }[]
}>()
</script>

<template>
  <div
    v-if="items.length > 0"
    class="glass-panel flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"
  >
    <div class="flex items-center gap-2 text-sm font-medium">
      <Music2 class="h-4 w-4 text-sound-500" aria-hidden="true" />
      <span>Mezcla activa</span>
    </div>
    <div class="flex flex-wrap gap-2">
      <span
        v-for="item in items"
        :key="item.categoryId"
        class="inline-flex items-center gap-1.5 rounded-full bg-sound-500/10 px-3 py-1 text-xs font-medium text-sound-800 dark:bg-sound-500/20 dark:text-sound-200"
      >
        <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-sound-500" aria-hidden="true" />
        {{ item.categoryName }}
      </span>
    </div>
  </div>
</template>
