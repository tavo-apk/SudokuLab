<script setup lang="ts">
import type { Difficulty, SudokuDigit } from '@features/sudoku/types'

import ActionToolbar from '@features/sudoku/components/ActionToolbar.vue'
import GameStatus from '@features/sudoku/components/GameStatus.vue'
import NumberPad from '@features/sudoku/components/NumberPad.vue'

defineProps<{
  difficulty: Difficulty
  notesMode: boolean
  canUndo: boolean
  digitCounts: Record<SudokuDigit, number>
  elapsedLabel: string
  mistakes: number
}>()

const emit = defineEmits<{
  digit: [value: SudokuDigit]
  erase: []
  undo: []
  'toggle-notes': []
  'new-game': [difficulty: Difficulty]
}>()
</script>

<template>
  <aside
    class="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-surface p-5 shadow-sm lg:sticky lg:top-24 dark:border-slate-700"
  >
    <div class="flex flex-col gap-1.5">
      <span class="text-xs font-semibold uppercase tracking-wide text-text-muted">Partida</span>
      <GameStatus :elapsed-label="elapsedLabel" :mistakes="mistakes" />
    </div>

    <div class="flex flex-col gap-2">
      <span class="text-xs font-semibold uppercase tracking-wide text-text-muted">Números</span>
      <NumberPad
        :digit-counts="digitCounts"
        @digit="emit('digit', $event)"
        @erase="emit('erase')"
      />
    </div>

    <div class="flex flex-col gap-2">
      <span class="text-xs font-semibold uppercase tracking-wide text-text-muted">Acciones</span>
      <ActionToolbar
        :notes-mode="notesMode"
        :can-undo="canUndo"
        @undo="emit('undo')"
        @toggle-notes="emit('toggle-notes')"
        @new-game="emit('new-game', difficulty)"
      />
    </div>
  </aside>
</template>
