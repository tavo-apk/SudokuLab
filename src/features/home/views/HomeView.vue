<script setup lang="ts">
import { useAppStore } from '@stores/index'

/** Architecture layer descriptions displayed on the home page */
const architectureLayers = [
  {
    name: 'Core',
    description: 'Entidades, interfaces y lógica de dominio independiente del framework.',
  },
  {
    name: 'Features',
    description: 'Módulos funcionales autocontenidos con vistas, componentes y casos de uso.',
  },
  {
    name: 'Shared',
    description: 'Componentes UI, utilidades y tipos reutilizables entre features.',
  },
] as const

const appStore = useAppStore()
</script>

<template>
  <section class="space-y-6">
    <header class="space-y-2">
      <p class="text-sm font-medium uppercase tracking-wide text-primary-600">Bienvenido</p>
      <h1 class="text-4xl font-bold text-text">{{ appStore.displayName }}</h1>
      <p class="max-w-2xl text-lg text-text-muted">
        Plataforma para aprender, practicar y resolver Sudoku. El proyecto está configurado con Vue
        3, TypeScript y Arquitectura Limpia, listo para escalar.
      </p>
    </header>

    <div class="grid gap-4 sm:grid-cols-3">
      <article
        v-for="item in architectureLayers"
        :key="item.name"
        class="rounded-xl border border-slate-200 bg-surface p-5 shadow-sm transition hover:shadow-md"
      >
        <h2 class="font-semibold text-text">{{ item.name }}</h2>
        <p class="mt-2 text-sm text-text-muted">{{ item.description }}</p>
      </article>
    </div>
  </section>
</template>
