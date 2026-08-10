<script setup lang="ts">
import type { SudokuDigit } from '@features/sudoku/types'

defineProps<{
  /** Count of how many times each digit already appears on the board */
  digitCounts: Record<SudokuDigit, number>
}>()

const emit = defineEmits<{
  digit: [value: SudokuDigit]
  erase: []
}>()

const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9] as const satisfies readonly SudokuDigit[]
</script>

<template>
  <div class="grid grid-cols-5 gap-2 sm:grid-cols-3">
    <button
      v-for="digit in digits"
      :key="digit"
      type="button"
      class="aspect-square rounded-lg border border-slate-200 bg-slate-200 text-xl font-semibold text-text transition hover:border-primary-300 hover:bg-primary-50 disabled:cursor-default disabled:opacity-30 disabled:hover:border-slate-200 disabled:hover:bg-slate-100 sm:text-2xl dark:border-slate-600 dark:bg-slate-700 dark:hover:border-primary-600 dark:hover:bg-primary-900/40 dark:disabled:hover:border-slate-600 dark:disabled:hover:bg-slate-700"
      :disabled="digitCounts[digit] >= 9"
      @click="emit('digit', digit)"
    >
      {{ digit }}
    </button>
    <button
      type="button"
      class="col-span-5 flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-surface-muted py-2 text-sm font-medium text-text-muted transition hover:border-slate-300 hover:text-text sm:col-span-3 dark:border-slate-600 dark:hover:border-slate-500"
      @click="emit('erase')"
    >
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path
          d="M16 3 21 8l-9.5 9.5H6L3 14.5 12.5 5a2 2 0 0 1 3 0Z"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path d="M9 18h11" stroke-linecap="round" />
      </svg>
      Borrar
    </button>
  </div>
</template>
