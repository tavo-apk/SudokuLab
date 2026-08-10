/**
 * Domain types for the Sudoku game feature.
 */

/** A valid Sudoku digit */
export type SudokuDigit = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

/** Difficulty levels supported by the demo puzzle set */
export type Difficulty = 'facil' | 'medio' | 'dificil'

/** State of a single board cell */
export interface SudokuCellState {
  /** Current value, or null when empty */
  value: SudokuDigit | null
  /** Whether the cell was pre-filled by the puzzle (not editable) */
  isFixed: boolean
  /** Pencil-mark candidates entered by the player (1-9) */
  notes: number[]
}

/** Flat 81-cell board, index = row * 9 + col */
export type SudokuBoard = SudokuCellState[]

/** Human-readable labels for each difficulty */
export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  facil: 'Fácil',
  medio: 'Medio',
  dificil: 'Difícil',
}
