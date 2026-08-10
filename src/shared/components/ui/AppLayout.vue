<script setup lang="ts">
/**
 * Root layout wrapper providing consistent page structure.
 */
import { useThemeStore } from '@stores'

withDefaults(
  defineProps<{
    /** Whether to show the application header */
    showHeader?: boolean
  }>(),
  { showHeader: true },
)

const themeStore = useThemeStore()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header
      v-if="showHeader !== false"
      class="sticky top-0 z-10 border-b border-slate-200 bg-surface/95 px-4 py-3 shadow-sm backdrop-blur sm:px-6 dark:border-slate-700"
    >
      <div class="mx-auto flex max-w-5xl items-center justify-between">
        <RouterLink to="/" class="flex items-center gap-2 transition hover:opacity-80">
          <svg
            class="h-7 w-7 text-primary-600"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
          </svg>
          <span class="text-lg font-bold tracking-tight text-text sm:text-xl">SudokuLab</span>
        </RouterLink>
        <nav class="flex items-center gap-4 text-sm text-text-muted">
          <RouterLink
            to="/"
            class="transition hover:text-primary-600"
            active-class="font-semibold text-primary-600"
          >
            Jugar
          </RouterLink>
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-text-muted transition hover:border-slate-300 hover:text-text dark:border-slate-600 dark:hover:border-slate-500"
            :aria-label="themeStore.isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
            @click="themeStore.toggleTheme()"
          >
            <svg
              v-if="themeStore.isDark"
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="12" cy="12" r="4" />
              <path
                d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                stroke-linecap="round"
              />
            </svg>
            <svg
              v-else
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" stroke-linejoin="round" />
            </svg>
          </button>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
      <slot />
    </main>

    <footer
      class="border-t border-slate-200 bg-surface px-4 py-5 text-center text-sm text-text-muted sm:px-6 dark:border-slate-700"
    >
      <p>&copy; {{ new Date().getFullYear() }} SudokuLab &middot; Hecho para amantes del Sudoku.</p>
    </footer>
  </div>
</template>
