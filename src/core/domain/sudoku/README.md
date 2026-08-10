# Motor de Sudoku (dominio)

Motor propio, sin librerías externas, ubicado enteramente en la capa de
dominio (`core/domain/sudoku`). No depende de Vue ni de ninguna feature;
cualquier UI o variante futura consume estos servicios a través de tipos
planos (`SudokuGrid = CellValue[][]`).

## Archivos

| Archivo             | Responsabilidad                                                       |
| -------------------- | ---------------------------------------------------------------------- |
| `types.ts`           | Tipos base: `SudokuGrid`, `CellValue`, `CellPosition`, `SudokuDifficulty`. |
| `SudokuRules.ts`      | Reglas puras: validez de una jugada, candidatos de una celda, heurística MRV. |
| `SudokuSolver.ts`     | Backtracking para resolver un tablero y para contar soluciones (unicidad). |
| `SudokuGenerator.ts`  | Genera tableros completos y "excava" celdas preservando solución única. |
| `random.ts`           | Fisher-Yates, usado para aleatorizar orden de candidatos y de excavado. |

## Algoritmo

### 1. Generar un tablero completo (`generateSolvedGrid`)

Backtracking clásico sobre un tablero vacío:

1. Se busca la celda vacía con **menos candidatos legales** (heurística MRV,
   `findMostConstrainedCell`). Priorizar la celda más restringida poda el
   árbol de búsqueda antes y detecta callejones sin salida rápidamente.
2. Se prueban sus candidatos en **orden aleatorio** (`shuffle`), para que
   cada llamada produzca un tablero distinto.
3. Si una rama no lleva a una solución, se deshace (`grid[r][c] = 0`) y se
   prueba el siguiente candidato.
4. Termina cuando no quedan celdas vacías (tablero completo y válido).

### 2. Resolver / contar soluciones (`SudokuSolver`)

Mismo backtracking con heurística MRV, reutilizado para dos operaciones:

- `solve(grid)`: devuelve la primera solución encontrada, o `null`.
- `countSolutions(grid, limit)`: cuenta soluciones distintas, cortando la
  búsqueda apenas se alcanza `limit` (por defecto 2). Esto es lo que hace
  barata la verificación de unicidad: no hace falta enumerar todas las
  soluciones, solo distinguir "una" de "más de una".
- `hasUniqueSolution(grid)` = `countSolutions(grid, 2) === 1`.

### 3. Generar el puzzle jugable (`generatePuzzle`, "dig holes")

Partiendo del tablero completo:

1. Se recorren las 81 celdas en **orden aleatorio**.
2. Por cada celda, se vacía temporalmente y se verifica con
   `hasUniqueSolution` si el tablero resultante conserva una única solución.
3. Si la sigue teniendo, la celda queda vacía (una pista menos). Si no, se
   restaura el valor original.
4. El proceso se detiene al alcanzar la cantidad de pistas objetivo según la
   dificultad (`DIFFICULTY_CLUES`), o cuando ninguna celda restante puede
   vaciarse sin romper la unicidad.

Esta estrategia garantiza, por construcción, que **todo puzzle generado
tiene exactamente una solución** — no se valida al final, se preserva en
cada paso.

## Complejidad y rendimiento

El backtracking con heurística MRV resuelve un Sudoku 9x9 típico en pocos
milisegundos; `countSolutions` con `limit = 2` corta la búsqueda apenas
detecta una segunda solución, evitando el costo de enumerarlas todas. Digear
un tablero completo implica hasta 81 verificaciones de unicidad, cada una
acotada por ese mismo límite.

## Reutilización para variantes futuras

El motor se diseñó para que las reglas de "misma fila / columna / caja" y el
tamaño del tablero no estén mezcladas con el algoritmo de búsqueda:

- **Killer Sudoku**: agregar restricciones de "jaulas" (suma de celdas) como
  una capa adicional de validación sobre `SudokuRules`, reutilizando
  `SudokuSolver`/`SudokuGenerator` tal cual para la parte de filas/columnas/cajas.
- **Samurai Sudoku**: cinco tableros 9x9 superpuestos; cada uno puede
  resolverse/generarse con la misma `SudokuSolver`/`SudokuGenerator`,
  coordinando las celdas compartidas en una capa de aplicación superior.
- **Irregular Sudoku**: `boxIndexOf` es el único punto que asume cajas 3x3;
  sustituirlo por un mapa de regiones arbitrario adapta las reglas sin tocar
  el algoritmo de backtracking.

## Capa de aplicación

`core/application/sudoku/GenerateSudokuPuzzleUseCase.ts` orquesta el
generador y, como red de seguridad, vuelve a verificar con el solver que el
puzzle entregado tiene solución única antes de devolverlo, usando el tipo
`Result` común de la aplicación en vez de lanzar excepciones.
