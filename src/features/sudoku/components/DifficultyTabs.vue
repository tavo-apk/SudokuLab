<script setup lang="ts">
import { DIFFICULTY_LABELS, type Difficulty } from '@features/sudoku/types'

defineProps<{
  /** Currently selected difficulty */
  difficulty: Difficulty
}>()

const emit = defineEmits<{
  select: [difficulty: Difficulty]
}>()

const difficulties = Object.keys(DIFFICULTY_LABELS) as Difficulty[]
</script>

<template>
  <div class="flex items-center justify-center gap-2 sm:justify-start">
    <button
      v-for="level in difficulties"
      :key="level"
      type="button"
      class="rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition"
      :class="
        difficulty === level
          ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/40 dark:text-primary-300'
          : 'text-text-muted hover:bg-slate-100 hover:text-text dark:hover:bg-slate-800'
      "
      @click="emit('select', level)"
    >
      {{ DIFFICULTY_LABELS[level] }}
    </button>
  </div>
</template>
