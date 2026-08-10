/**
 * Fisher-Yates shuffle. Returns a new array in randomized order; the input
 * is left untouched. Used to randomize candidate and cell-removal order so
 * generated grids and puzzles are not deterministic.
 */
export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
