<script setup lang="ts">
import ControlPanel from '@features/sudoku/components/ControlPanel.vue'
import DifficultyTabs from '@features/sudoku/components/DifficultyTabs.vue'
import SudokuBoard from '@features/sudoku/components/SudokuBoard.vue'
import { useSudokuBoard } from '@features/sudoku/composables/useSudokuBoard'
import type { Difficulty, SudokuDigit } from '@features/sudoku/types'

const {
  board,
  difficulty,
  selectedIndex,
  notesMode,
  mistakes,
  elapsedLabel,
  canUndo,
  digitCounts,
  hasConflict,
  isPeer,
  selectCell,
  placeDigit,
  eraseSelected,
  undo,
  toggleNotesMode,
  newGame,
} = useSudokuBoard()

function handleNewGame(nextDifficulty: Difficulty): void {
  newGame(nextDifficulty)
}

function handleDigit(digit: SudokuDigit): void {
  placeDigit(digit)
}
</script>

<template>
  <section class="flex flex-col gap-6">
    <!-- <header class="space-y-1 text-center sm:text-left">
      <h1 class="text-2xl font-bold text-text sm:text-3xl">Sudoku</h1>
      <p class="text-sm text-text-muted">Selecciona una casilla y completa el tablero.</p>
    </header> -->

    <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
      <div class="flex flex-col gap-4">
        <DifficultyTabs :difficulty="difficulty" @select="handleNewGame" />

        <SudokuBoard
          :board="board"
          :selected-index="selectedIndex"
          :is-peer="isPeer"
          :has-conflict="hasConflict"
          @select="selectCell"
        />
      </div>

      <ControlPanel
        :difficulty="difficulty"
        :notes-mode="notesMode"
        :can-undo="canUndo"
        :digit-counts="digitCounts"
        :elapsed-label="elapsedLabel"
        :mistakes="mistakes"
        @digit="handleDigit"
        @erase="eraseSelected"
        @undo="undo"
        @toggle-notes="toggleNotesMode"
        @new-game="handleNewGame"
      />
    </div>
  </section>
</template>
