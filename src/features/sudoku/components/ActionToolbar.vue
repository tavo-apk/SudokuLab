<script setup lang="ts">
defineProps<{
  /** Whether notes/pencil-mark mode is active */
  notesMode: boolean
  /** Whether there is a previous state to restore */
  canUndo: boolean
}>()

const emit = defineEmits<{
  undo: []
  'toggle-notes': []
  'new-game': []
}>()
</script>

<template>
  <div class="grid grid-cols-3 gap-2">
    <button
      type="button"
      class="flex flex-col items-center gap-1 rounded-lg border border-slate-200 bg-surface py-2.5 text-xs font-medium text-text-muted transition hover:border-slate-300 hover:text-text disabled:cursor-default disabled:opacity-30 dark:border-slate-600 dark:hover:border-slate-500"
      :disabled="!canUndo"
      @click="emit('undo')"
    >
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M9 14 4 9l5-5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M4 9h10a6 6 0 0 1 0 12h-1" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      Deshacer
    </button>

    <button
      type="button"
      class="flex flex-col items-center gap-1 rounded-lg border py-2.5 text-xs font-medium transition"
      :class="
        notesMode
          ? 'border-primary-300 bg-primary-50 text-primary-700 dark:border-primary-600 dark:bg-primary-900/40 dark:text-primary-300'
          : 'border-slate-200 bg-surface text-text-muted hover:border-slate-300 hover:text-text dark:border-slate-600 dark:hover:border-slate-500'
      "
      @click="emit('toggle-notes')"
    >
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="m16.5 3.5 4 4L8 20H4v-4Z" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      Notas
    </button>

    <button
      type="button"
      class="flex flex-col items-center gap-1 rounded-lg border border-slate-200 bg-surface py-2.5 text-xs font-medium text-text-muted transition hover:border-slate-300 hover:text-text dark:border-slate-600 dark:hover:border-slate-500"
      @click="emit('new-game')"
    >
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path
          d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 4v4h-4M6 20v-4h4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      Nuevo
    </button>
  </div>
</template>
