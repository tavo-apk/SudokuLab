/**
 * Application entry point.
 * Bootstraps Vue with providers (Pinia, Router) and mounts the root component.
 */
import '@assets/styles/main.css'

import { createApp } from 'vue'

import App from '@app/App.vue'
import { setupProviders } from '@app/providers'

const app = createApp(App)

setupProviders(app)

app.mount('#app')
