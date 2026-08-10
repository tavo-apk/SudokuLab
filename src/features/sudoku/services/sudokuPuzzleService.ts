import { GenerateSudokuPuzzleUseCase } from '@core/application/sudoku'
import type { SudokuDifficulty, SudokuGrid } from '@core/domain/sudoku'
import type { Difficulty, SudokuBoard, SudokuDigit } from '@features/sudoku/types'

const generatePuzzle = new GenerateSudokuPuzzleUseCase()

/** Maps the feature's Spanish-labeled difficulty to the domain engine's tiers */
const DIFFICULTY_TO_DOMAIN: Record<Difficulty, SudokuDifficulty> = {
  facil: 'easy',
  medio: 'medium',
  dificil: 'hard',
}

/** Converts a domain grid (`0` = empty) into the UI-facing flat cell-state board */
function toBoard(grid: SudokuGrid): SudokuBoard {
  return grid.flatMap((row) =>
    row.map((value) => ({
      value: value === 0 ? null : (value as SudokuDigit),
      isFixed: value !== 0,
      notes: [],
    })),
  )
}

/**
 * Generates a fresh Sudoku board for the given difficulty using the core
 * domain engine (backtracking generator, solver-verified unique solution).
 */
export function getRandomPuzzle(difficulty: Difficulty): SudokuBoard {
  const result = generatePuzzle.execute(DIFFICULTY_TO_DOMAIN[difficulty])

  if (!result.success) {
    throw new Error(result.error)
  }

  return toBoard(result.data.puzzle)
}
