import { fail, ok, type Result } from '@core/application/types/Result'
import { SudokuGenerator } from '@core/domain/sudoku/SudokuGenerator'
import { SudokuSolver } from '@core/domain/sudoku/SudokuSolver'
import type { GeneratedPuzzle, SudokuDifficulty } from '@core/domain/sudoku/types'

/**
 * Application-layer use case: generates a Sudoku puzzle and, as a safety
 * net independent of the generator's own uniqueness checks, verifies with
 * the solver that the delivered puzzle has exactly one solution.
 */
export class GenerateSudokuPuzzleUseCase {
  private readonly generator: SudokuGenerator
  private readonly solver: SudokuSolver

  constructor(
    generator: SudokuGenerator = new SudokuGenerator(),
    solver: SudokuSolver = new SudokuSolver(),
  ) {
    this.generator = generator
    this.solver = solver
  }

  /**
   * @param difficulty - Target clue-count tier (default `'medium'`).
   * @returns The puzzle and its solution, or a failure if the generated
   * board unexpectedly lacks a unique solution.
   */
  execute(difficulty: SudokuDifficulty = 'medium'): Result<GeneratedPuzzle> {
    const generated = this.generator.generatePuzzle(difficulty)

    if (!this.solver.hasUniqueSolution(generated.puzzle)) {
      return fail('El tablero generado no tiene una solución única.')
    }

    return ok(generated)
  }
}
