import { shuffle } from './random'
import { cloneGrid, createEmptyGrid, findMostConstrainedCell, isGridComplete } from './SudokuRules'
import { SudokuSolver } from './SudokuSolver'
import {
  GRID_SIZE,
  type CellValue,
  type GeneratedPuzzle,
  type SudokuDifficulty,
  type SudokuGrid,
} from './types'

/** Clues (filled cells) left on the board per difficulty tier; fewer clues means harder. */
export const DIFFICULTY_CLUES: Record<SudokuDifficulty, number> = {
  easy: 42,
  medium: 34,
  hard: 27,
}

/**
 * Generates full, rules-valid Sudoku grids and derives playable puzzles
 * from them with a guaranteed unique solution.
 *
 * Two-phase strategy:
 *  1. `generateSolvedGrid` fills an empty grid via randomized backtracking
 *     (same search as `SudokuSolver`, but candidate order is shuffled so
 *     each call yields a different complete grid).
 *  2. `generatePuzzle` "digs holes" into that solution in random cell
 *     order, using `SudokuSolver.hasUniqueSolution` after every removal to
 *     ensure the puzzle never loses its single-solution guarantee. A
 *     removal that would introduce a second solution is rolled back.
 */
export class SudokuGenerator {
  private readonly solver = new SudokuSolver()

  /** Builds a complete, randomly-filled, rules-valid 9x9 grid. */
  generateSolvedGrid(): SudokuGrid {
    const grid = createEmptyGrid()
    this.fill(grid)
    return grid
  }

  /**
   * Generates a puzzle with a unique solution.
   * @param difficulty - Target clue-count tier (default `'medium'`).
   */
  generatePuzzle(difficulty: SudokuDifficulty = 'medium'): GeneratedPuzzle {
    const solution = this.generateSolvedGrid()
    const puzzle = this.digHoles(cloneGrid(solution), DIFFICULTY_CLUES[difficulty])
    return { puzzle, solution }
  }

  /** Randomized backtracking fill: same search as the solver, shuffled candidate order. */
  private fill(grid: SudokuGrid): boolean {
    const target = findMostConstrainedCell(grid)
    if (!target) return isGridComplete(grid)
    if (target.candidates.length === 0) return false

    for (const value of shuffle(target.candidates)) {
      grid[target.row][target.col] = value
      if (this.fill(grid)) return true
      grid[target.row][target.col] = 0
    }

    return false
  }

  /**
   * Empties cells one at a time, in random order, keeping each removal only
   * when the solver still finds exactly one solution afterwards. Stops once
   * the clue budget is reached or no remaining cell can be safely emptied.
   */
  private digHoles(grid: SudokuGrid, targetClues: number): SudokuGrid {
    const positions = shuffle(
      Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, index) => ({
        row: Math.floor(index / GRID_SIZE),
        col: index % GRID_SIZE,
      })),
    )

    let clues = GRID_SIZE * GRID_SIZE

    for (const { row, col } of positions) {
      if (clues <= targetClues) break

      const removed = grid[row][col] as CellValue
      grid[row][col] = 0

      if (this.solver.hasUniqueSolution(grid)) {
        clues -= 1
      } else {
        grid[row][col] = removed
      }
    }

    return grid
  }
}
