import { computed, onMounted, onUnmounted, ref } from 'vue'

import { getRandomPuzzle } from '@features/sudoku/services/sudokuPuzzleService'
import type { Difficulty, SudokuBoard, SudokuDigit } from '@features/sudoku/types'

const BOARD_SIZE = 9

/** Row index (0-8) for a flat board index */
function rowOf(index: number): number {
  return Math.floor(index / BOARD_SIZE)
}

/** Column index (0-8) for a flat board index */
function colOf(index: number): number {
  return index % BOARD_SIZE
}

/** 3x3 box index (0-8) for a flat board index */
function boxOf(index: number): number {
  return Math.floor(rowOf(index) / 3) * 3 + Math.floor(colOf(index) / 3)
}

/** Formats a duration in seconds as mm:ss */
export function formatElapsed(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, '0')
  const seconds = (totalSeconds % 60).toString().padStart(2, '0')
  return `${minutes}:${seconds}`
}

/**
 * Encapsulates all interactive state for a Sudoku game: the board, selection,
 * notes mode, timer and mistake tracking. Kept UI-agnostic so it can be
 * reused by any view or component in the feature.
 */
export function useSudokuBoard(initialDifficulty: Difficulty = 'medio') {
  const difficulty = ref<Difficulty>(initialDifficulty)
  const board = ref<SudokuBoard>(getRandomPuzzle(difficulty.value))
  const selectedIndex = ref<number | null>(null)
  const notesMode = ref(false)
  const mistakes = ref(0)
  const elapsedSeconds = ref(0)

  const history: SudokuBoard[] = []
  let timerHandle: ReturnType<typeof setInterval> | undefined

  const elapsedLabel = computed(() => formatElapsed(elapsedSeconds.value))
  const canUndo = computed(() => history.length > 0)

  /** Count of each digit currently placed on the board (1-9) */
  const digitCounts = computed(() => {
    const counts: Record<SudokuDigit, number> = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
      6: 0,
      7: 0,
      8: 0,
      9: 0,
    }
    for (const cell of board.value) {
      if (cell.value !== null) counts[cell.value] += 1
    }
    return counts
  })

  const isComplete = computed(() => board.value.every((cell) => cell.value !== null))

  /** Whether the given cell conflicts with a same-value peer in its row, column or box */
  function hasConflict(index: number): boolean {
    const cell = board.value[index]
    if (!cell.value) return false
    return board.value.some((other, otherIndex) => {
      if (otherIndex === index || other.value !== cell.value) return false
      return (
        rowOf(otherIndex) === rowOf(index) ||
        colOf(otherIndex) === colOf(index) ||
        boxOf(otherIndex) === boxOf(index)
      )
    })
  }

  /** Whether a cell shares a row, column or box with the currently selected cell */
  function isPeer(index: number): boolean {
    if (selectedIndex.value === null) return false
    if (selectedIndex.value === index) return false
    return (
      rowOf(selectedIndex.value) === rowOf(index) ||
      colOf(selectedIndex.value) === colOf(index) ||
      boxOf(selectedIndex.value) === boxOf(index)
    )
  }

  function selectCell(index: number): void {
    selectedIndex.value = index
  }

  function snapshot(): void {
    history.push(board.value.map((cell) => ({ ...cell, notes: [...cell.notes] })))
  }

  /** Places a digit in the selected cell, or toggles a pencil-mark note when notes mode is on */
  function placeDigit(digit: SudokuDigit): void {
    if (selectedIndex.value === null) return
    const cell = board.value[selectedIndex.value]
    if (cell.isFixed) return

    snapshot()

    if (notesMode.value) {
      cell.notes = cell.notes.includes(digit)
        ? cell.notes.filter((note) => note !== digit)
        : [...cell.notes, digit].sort()
      return
    }

    cell.value = digit
    cell.notes = []

    if (hasConflict(selectedIndex.value)) {
      mistakes.value += 1
    }
  }

  /** Clears the value and notes of the selected cell */
  function eraseSelected(): void {
    if (selectedIndex.value === null) return
    const cell = board.value[selectedIndex.value]
    if (cell.isFixed) return

    snapshot()
    cell.value = null
    cell.notes = []
  }

  function undo(): void {
    const previous = history.pop()
    if (previous) board.value = previous
  }

  function toggleNotesMode(): void {
    notesMode.value = !notesMode.value
  }

  /** Starts a new game, optionally switching difficulty */
  function newGame(nextDifficulty: Difficulty = difficulty.value): void {
    difficulty.value = nextDifficulty
    board.value = getRandomPuzzle(nextDifficulty)
    selectedIndex.value = null
    notesMode.value = false
    mistakes.value = 0
    elapsedSeconds.value = 0
    history.length = 0
  }

  /** Moves the selection by a row/column offset, clamped to the board edges */
  function moveSelection(rowDelta: number, colDelta: number): void {
    const base = selectedIndex.value ?? 0
    const row = Math.min(BOARD_SIZE - 1, Math.max(0, rowOf(base) + rowDelta))
    const col = Math.min(BOARD_SIZE - 1, Math.max(0, colOf(base) + colDelta))
    selectedIndex.value = row * BOARD_SIZE + col
  }

  /** Handles keyboard input: digits place values, arrows move selection, backspace erases */
  function handleKeydown(event: KeyboardEvent): void {
    if (event.key >= '1' && event.key <= '9') {
      event.preventDefault()
      placeDigit(Number(event.key) as SudokuDigit)
      return
    }

    switch (event.key) {
      case 'Backspace':
      case 'Delete':
      case '0':
        event.preventDefault()
        eraseSelected()
        break
      case 'ArrowUp':
        event.preventDefault()
        moveSelection(-1, 0)
        break
      case 'ArrowDown':
        event.preventDefault()
        moveSelection(1, 0)
        break
      case 'ArrowLeft':
        event.preventDefault()
        moveSelection(0, -1)
        break
      case 'ArrowRight':
        event.preventDefault()
        moveSelection(0, 1)
        break
    }
  }

  onMounted(() => {
    timerHandle = setInterval(() => {
      elapsedSeconds.value += 1
    }, 1000)
    window.addEventListener('keydown', handleKeydown)
  })

  onUnmounted(() => {
    if (timerHandle) clearInterval(timerHandle)
    window.removeEventListener('keydown', handleKeydown)
  })

  return {
    board,
    difficulty,
    selectedIndex,
    notesMode,
    mistakes,
    elapsedLabel,
    canUndo,
    digitCounts,
    isComplete,
    hasConflict,
    isPeer,
    selectCell,
    placeDigit,
    eraseSelected,
    undo,
    toggleNotesMode,
    newGame,
  }
}
