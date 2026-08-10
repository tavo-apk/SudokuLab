<script setup lang="ts">
defineProps<{
  /** Formatted elapsed time, e.g. "05:12" */
  elapsedLabel: string
  /** Number of mistakes made so far */
  mistakes: number
}>()
</script>

<template>
  <div
    class="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-600"
  >
    <span class="flex items-center gap-1.5 font-mono text-text">
      <svg
        class="h-4 w-4 text-slate-400"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      {{ elapsedLabel }}
    </span>
    <span class="flex items-center gap-1.5 text-text-muted">
      Errores:
      <span class="font-semibold" :class="mistakes > 0 ? 'text-red-500 dark:text-red-400' : 'text-text'">{{
        mistakes
      }}</span>
    </span>
  </div>
</template>
