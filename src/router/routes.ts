import type { RouteRecordRaw } from 'vue-router'

/**
 * Application route definitions.
 * Each feature module exposes its routes through a dedicated file.
 */
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@features/home/views/HomeView.vue'),
    meta: {
      title: 'Inicio',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@features/home/views/NotFoundView.vue'),
    meta: {
      title: 'Página no encontrada',
    },
  },
]
