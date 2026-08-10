<script setup lang="ts">
import { computed } from 'vue'

import type { SudokuCellState } from '@features/sudoku/types'

const props = defineProps<{
  /** Cell data to render */
  cell: SudokuCellState
  /** Zero-based index of this cell within the flat board */
  index: number
  /** Whether this cell is currently selected */
  isSelected: boolean
  /** Whether this cell shares a row, column or box with the selection */
  isPeer: boolean
  /** Whether this cell shares the selected value (for soft highlighting) */
  isSameValue: boolean
  /** Whether this cell's value conflicts with another cell */
  hasConflict: boolean
}>()

const emit = defineEmits<{
  select: [index: number]
}>()

/** Right/bottom border weight to draw the 3x3 sub-grid divisions */
const boxBorders = computed(() => {
  const row = Math.floor(props.index / 9)
  const col = props.index % 9
  return {
    'border-r-2 border-r-slate-300 dark:border-r-slate-600': col % 3 === 2 && col !== 8,
    'border-b-2 border-b-slate-300 dark:border-b-slate-600': row % 3 === 2 && row !== 8,
  }
})
</script>

<template>
  <button
    type="button"
    class="relative flex aspect-square items-center justify-center border border-slate-200 text-lg font-medium transition sm:text-2xl dark:border-slate-700"
    :class="[
      boxBorders,
      cell.isFixed ? 'text-slate-800 dark:text-slate-100' : 'text-primary-600 dark:text-primary-400',
      hasConflict ? 'text-red-500 dark:text-red-400' : '',
      isSelected
        ? 'bg-primary-200 ring-2 ring-inset ring-primary-400 z-10 dark:bg-primary-800/60 dark:ring-primary-500'
        : isSameValue
          ? 'bg-primary-100 font-semibold dark:bg-primary-900/40'
          : isPeer
            ? 'bg-slate-100 dark:bg-slate-800/60'
            : 'bg-surface hover:bg-slate-50 dark:hover:bg-slate-800',
    ]"
    @click="emit('select', index)"
  >
    <span v-if="cell.value">{{ cell.value }}</span>
    <span v-else-if="cell.notes.length" class="grid grid-cols-3 gap-0 p-0.5 leading-none">
      <span
        v-for="digit in 9"
        :key="digit"
        class="flex h-2.5 w-2.5 items-center justify-center text-[8px] font-normal text-text-muted sm:h-3 sm:w-3 sm:text-[9px]"
      >
        {{ cell.notes.includes(digit) ? digit : '' }}
      </span>
    </span>
  </button>
</template>
