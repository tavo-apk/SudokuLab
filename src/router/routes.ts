import type { RouteRecordRaw } from 'vue-router'

/**
 * Application route definitions.
 * Each feature module exposes its routes through a dedicated file.
 */
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'sudoku',
    component: () => import('@features/sudoku/views/SudokuView.vue'),
    meta: {
      title: 'Jugar Sudoku',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@features/errors/views/NotFoundView.vue'),
    meta: {
      title: 'Página no encontrada',
    },
  },
]
