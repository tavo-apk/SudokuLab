import type { App } from 'vue'
import { createPinia } from 'pinia'

import router from '@router/index'

/**
 * Registers global application providers (Pinia, Vue Router).
 *
 * @param app - Vue application instance
 */
export function setupProviders(app: App): void {
  const pinia = createPinia()

  app.use(pinia)
  app.use(router)
}
