import { defineStore } from 'pinia'
import { computed, ref, watchEffect } from 'vue'

const THEME_STORAGE_KEY = 'sudokulab-theme'

export type ThemeMode = 'light' | 'dark'

/**
 * Reads the initial theme from localStorage, falling back to the OS preference.
 */
function getInitialTheme(): ThemeMode {
  const stored = localStorage.getItem(THEME_STORAGE_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Global theme store.
 * Tracks light/dark mode, persists the choice, and syncs the `dark` class on `<html>`.
 */
export const useThemeStore = defineStore('theme', () => {
  const mode = ref<ThemeMode>(getInitialTheme())

  const isDark = computed(() => mode.value === 'dark')

  watchEffect(() => {
    document.documentElement.classList.toggle('dark', mode.value === 'dark')
    localStorage.setItem(THEME_STORAGE_KEY, mode.value)
  })

  /**
   * Toggles between light and dark mode.
   */
  function toggleTheme(): void {
    mode.value = mode.value === 'dark' ? 'light' : 'dark'
  }

  return {
    mode,
    isDark,
    toggleTheme,
  }
})
