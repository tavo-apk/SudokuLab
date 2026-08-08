import { createRouter, createWebHistory } from 'vue-router'

import { routes } from '@router/routes'

/**
 * Vue Router instance configured with HTML5 history mode.
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

router.afterEach((to) => {
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'SudokuLab'
  document.title = `${title} | SudokuLab`
})

export default router
