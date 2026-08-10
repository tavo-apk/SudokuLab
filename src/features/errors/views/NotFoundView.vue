<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome(): void {
  void router.push({ name: 'sudoku' })
}
</script>

<template>
  <section class="flex flex-col items-center justify-center py-16 text-center">
    <h1 class="text-6xl font-bold text-primary-600">404</h1>
    <p class="mt-4 text-xl text-text-muted">La página que buscas no existe.</p>
    <button
      type="button"
      class="mt-8 rounded-lg bg-primary-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-primary-700"
      @click="goHome"
    >
      Volver al inicio
    </button>
  </section>
</template>
