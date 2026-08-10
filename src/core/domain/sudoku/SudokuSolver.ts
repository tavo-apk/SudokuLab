import { cloneGrid, findMostConstrainedCell, isGridComplete } from './SudokuRules'
import type { SudokuGrid } from './types'

/**
 * Backtracking Sudoku solver.
 *
 * Repeatedly picks the empty cell with the fewest legal candidates (see
 * `findMostConstrainedCell`) and tries each one, backtracking on dead ends.
 * The same search powers three needs:
 *  - `solve`: find any valid completion of a grid.
 *  - `countSolutions` / `hasUniqueSolution`: the puzzle generator digs holes
 *    into a solved grid and must confirm, after every removal, that the
 *    remaining puzzle still has exactly one solution.
 */
export class SudokuSolver {
  /**
   * Finds a solution for `grid`, if one exists.
   * @param grid - Partially or fully filled grid; not mutated.
   * @returns A completed grid, or null if the puzzle is unsolvable.
   */
  solve(grid: SudokuGrid): SudokuGrid | null {
    const working = cloneGrid(grid)
    return this.backtrack(working) ? working : null
  }

  /**
   * Counts distinct solutions of `grid`, stopping as soon as `limit` is
   * reached. Generation only needs to distinguish "exactly one" from "more
   * than one", so the default limit of 2 keeps the search cheap.
   */
  countSolutions(grid: SudokuGrid, limit = 2): number {
    const working = cloneGrid(grid)
    const counter = { value: 0 }
    this.countBacktrack(working, limit, counter)
    return counter.value
  }

  /** Whether `grid` has exactly one solution. */
  hasUniqueSolution(grid: SudokuGrid): boolean {
    return this.countSolutions(grid, 2) === 1
  }

  private backtrack(grid: SudokuGrid): boolean {
    const target = findMostConstrainedCell(grid)
    if (!target) return isGridComplete(grid)
    if (target.candidates.length === 0) return false

    for (const value of target.candidates) {
      grid[target.row][target.col] = value
      if (this.backtrack(grid)) return true
      grid[target.row][target.col] = 0
    }

    return false
  }

  private countBacktrack(grid: SudokuGrid, limit: number, counter: { value: number }): void {
    if (counter.value >= limit) return

    const target = findMostConstrainedCell(grid)
    if (!target) {
      counter.value += 1
      return
    }
    if (target.candidates.length === 0) return

    for (const value of target.candidates) {
      grid[target.row][target.col] = value
      this.countBacktrack(grid, limit, counter)
      grid[target.row][target.col] = 0
      if (counter.value >= limit) return
    }
  }
}
