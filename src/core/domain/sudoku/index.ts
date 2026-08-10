/**
 * Sudoku domain barrel export.
 * Pure TypeScript engine: no Vue or UI dependencies. See README.md in this
 * folder for the algorithm write-up.
 */
export {
  boxIndexOf,
  cloneGrid,
  createEmptyGrid,
  findMostConstrainedCell,
  getCandidates,
  isGridComplete,
  isValidPlacement,
  type ConstrainedCell,
} from './SudokuRules'
export { DIFFICULTY_CLUES, SudokuGenerator } from './SudokuGenerator'
export { SudokuSolver } from './SudokuSolver'
export { shuffle } from './random'
export {
  BOX_SIZE,
  GRID_SIZE,
  type CellPosition,
  type CellValue,
  type GeneratedPuzzle,
  type SudokuDifficulty,
  type SudokuGrid,
} from './types'
