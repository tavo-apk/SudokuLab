/**
 * Core Sudoku domain types. Framework-agnostic representation of a 9x9 grid,
 * shared by the generator, solver and every future variant built on top of
 * this engine (Killer, Samurai, Irregular Sudoku).
 */

/** Board dimension: a standard 9x9 grid split into 3x3 boxes */
export const GRID_SIZE = 9

/** Side length of a box (region) within the grid */
export const BOX_SIZE = 3

/** A single cell value; 0 represents an empty cell */
export type CellValue = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

/** Row-major 9x9 grid of cell values */
export type SudokuGrid = CellValue[][]

/** Zero-based coordinates of a cell within the grid */
export interface CellPosition {
  row: number
  col: number
}

/** Difficulty tiers supported by the generator, driven by target clue count */
export type SudokuDifficulty = 'easy' | 'medium' | 'hard'

/** Output of generating a puzzle: the playable grid and its unique solution */
export interface GeneratedPuzzle {
  puzzle: SudokuGrid
  solution: SudokuGrid
}
