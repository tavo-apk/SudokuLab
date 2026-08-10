import { BOX_SIZE, GRID_SIZE, type CellPosition, type CellValue, type SudokuGrid } from './types'

/** Creates a new empty 9x9 grid, every cell set to 0. */
export function createEmptyGrid(): SudokuGrid {
  return Array.from({ length: GRID_SIZE }, () => Array<CellValue>(GRID_SIZE).fill(0))
}

/** Returns a deep copy of a grid, safe to mutate independently of the original. */
export function cloneGrid(grid: SudokuGrid): SudokuGrid {
  return grid.map((row) => [...row])
}

/** Index (0-8) of the 3x3 box that contains the given cell. */
export function boxIndexOf({ row, col }: CellPosition): number {
  return Math.floor(row / BOX_SIZE) * BOX_SIZE + Math.floor(col / BOX_SIZE)
}

/**
 * Whether `value` can legally occupy (row, col): it must not already appear
 * in the same row, column or 3x3 box. A value of 0 (empty) is always valid.
 */
export function isValidPlacement(
  grid: SudokuGrid,
  row: number,
  col: number,
  value: CellValue,
): boolean {
  if (value === 0) return true

  for (let i = 0; i < GRID_SIZE; i++) {
    if (grid[row][i] === value || grid[i][col] === value) return false
  }

  const boxRow = Math.floor(row / BOX_SIZE) * BOX_SIZE
  const boxCol = Math.floor(col / BOX_SIZE) * BOX_SIZE
  for (let r = boxRow; r < boxRow + BOX_SIZE; r++) {
    for (let c = boxCol; c < boxCol + BOX_SIZE; c++) {
      if (grid[r][c] === value) return false
    }
  }

  return true
}

/** Whether every cell in the grid holds a non-zero value. */
export function isGridComplete(grid: SudokuGrid): boolean {
  return grid.every((row) => row.every((value) => value !== 0))
}

/** Digits (1-9) that can legally be placed at (row, col) given the current grid. */
export function getCandidates(grid: SudokuGrid, row: number, col: number): CellValue[] {
  const candidates: CellValue[] = []
  for (let value = 1; value <= 9; value++) {
    if (isValidPlacement(grid, row, col, value as CellValue)) candidates.push(value as CellValue)
  }
  return candidates
}

/** An empty cell paired with its currently legal candidate values. */
export interface ConstrainedCell extends CellPosition {
  candidates: CellValue[]
}

/**
 * Locates the empty cell with the fewest legal candidates (the Minimum
 * Remaining Values heuristic). Branching on the most constrained cell first
 * keeps the backtracking search tree shallow and surfaces dead ends
 * (candidates.length === 0) as early as possible. Returns null once the
 * grid has no empty cells left.
 */
export function findMostConstrainedCell(grid: SudokuGrid): ConstrainedCell | null {
  let best: ConstrainedCell | null = null

  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] !== 0) continue

      const candidates = getCandidates(grid, row, col)
      if (candidates.length === 0) return { row, col, candidates }
      if (!best || candidates.length < best.candidates.length) {
        best = { row, col, candidates }
      }
    }
  }

  return best
}
