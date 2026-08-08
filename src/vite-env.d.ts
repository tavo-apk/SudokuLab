/// <reference types="vite/client" />

/**
 * Route meta fields extension for Vue Router.
 */
declare module 'vue-router' {
  interface RouteMeta {
    /** Page title displayed in the browser tab */
    title?: string
  }
}

export {}
