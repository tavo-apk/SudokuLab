<script setup lang="ts">
import type { SudokuBoard } from '@features/sudoku/types'

import SudokuCell from '@features/sudoku/components/SudokuCell.vue'

const props = defineProps<{
  /** Flat 81-cell board to render */
  board: SudokuBoard
  /** Currently selected cell index, if any */
  selectedIndex: number | null
  /** Returns whether a cell shares row/column/box with the selection */
  isPeer: (index: number) => boolean
  /** Returns whether a cell's value conflicts with a peer */
  hasConflict: (index: number) => boolean
}>()

const emit = defineEmits<{
  select: [index: number]
}>()

/** Whether a cell holds the same value as the currently selected cell */
function isSameValue(index: number): boolean {
  if (props.selectedIndex === null) return false
  const selected = props.board[props.selectedIndex]
  if (!selected.value) return false
  return props.board[index].value === selected.value
}
</script>

<template>
  <div
    class="mx-auto grid aspect-square w-full max-w-[min(94vw,38rem)] grid-cols-9 grid-rows-9 overflow-hidden rounded-xl border-2 border-slate-300 bg-surface shadow-sm dark:border-slate-600"
  >
    <SudokuCell
      v-for="(cell, index) in board"
      :key="index"
      :cell="cell"
      :index="index"
      :is-selected="selectedIndex === index"
      :is-peer="isPeer(index)"
      :is-same-value="isSameValue(index)"
      :has-conflict="hasConflict(index)"
      @select="emit('select', $event)"
    />
  </div>
</template>
