import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

/**
 * Global application store.
 * Manages cross-cutting UI state such as loading indicators and app metadata.
 */
export const useAppStore = defineStore('app', () => {
  const isLoading = ref(false)
  const appName = ref('SudokuLab')

  const displayName = computed(() => appName.value)

  /**
   * Sets the global loading state.
   *
   * @param value - Whether the application is in a loading state
   */
  function setLoading(value: boolean): void {
    isLoading.value = value
  }

  return {
    isLoading,
    appName,
    displayName,
    setLoading,
  }
})
