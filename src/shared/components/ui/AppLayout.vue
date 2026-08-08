<script setup lang="ts">
/**
 * Root layout wrapper providing consistent page structure.
 */
defineProps<{
  /** Whether to show the application header */
  showHeader?: boolean
}>()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <header
      v-if="showHeader !== false"
      class="border-b border-slate-200 bg-surface px-6 py-4 shadow-sm"
    >
      <div class="mx-auto flex max-w-5xl items-center justify-between">
        <RouterLink
          to="/"
          class="text-xl font-bold text-primary-700 transition hover:text-primary-600"
        >
          SudokuLab
        </RouterLink>
        <nav class="flex gap-4 text-sm text-text-muted">
          <RouterLink
            to="/"
            class="transition hover:text-primary-600"
            active-class="font-semibold text-primary-600"
          >
            Inicio
          </RouterLink>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
      <slot />
    </main>

    <footer
      class="border-t border-slate-200 bg-surface px-6 py-4 text-center text-sm text-text-muted"
    >
      &copy; {{ new Date().getFullYear() }} SudokuLab
    </footer>
  </div>
</template>
