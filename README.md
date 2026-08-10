# SudokuLab

Plataforma web para aprender, practicar y resolver Sudoku. Construida con **Vue 3**, **TypeScript** y **Vite**, siguiendo principios de **Arquitectura Limpia** para facilitar el crecimiento del proyecto.

## Stack tecnológico

| Tecnología   | Propósito                        |
| ------------ | -------------------------------- |
| Vue 3        | Framework UI (Composition API)   |
| TypeScript   | Tipado estático                  |
| Vite         | Bundler y servidor de desarrollo |
| Tailwind CSS | Estilos utilitarios              |
| Vue Router   | Enrutamiento SPA                 |
| Pinia        | Gestión de estado                |
| ESLint       | Linting de código                |
| Prettier     | Formateo de código               |

## Requisitos previos

- Node.js >= 20
- npm >= 10

## Inicio rápido

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview
```

## Scripts disponibles

| Script                 | Descripción                         |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Inicia el servidor de desarrollo    |
| `npm run build`        | Compila el proyecto para producción |
| `npm run preview`      | Previsualiza el build de producción |
| `npm run lint`         | Ejecuta ESLint                      |
| `npm run lint:fix`     | Corrige errores de ESLint           |
| `npm run format`       | Formatea el código con Prettier     |
| `npm run format:check` | Verifica formato con Prettier       |
| `npm run typecheck`    | Verifica tipos TypeScript           |

## Arquitectura del proyecto

El proyecto sigue **Arquitectura Limpia** organizada en capas con responsabilidades claras:

```
src/
├── app/              # Capa de aplicación (bootstrap, providers, App.vue)
├── core/             # Dominio y lógica de negocio (framework-agnostic)
│   ├── domain/       # Entidades e interfaces
│   └── application/  # Tipos y casos de uso compartidos
├── features/         # Módulos funcionales autocontenidos
│   ├── sudoku/       # Juego: tablero, panel de controles, composables
│   └── errors/       # Vistas de error (404)
├── shared/           # Código reutilizable entre features
│   ├── components/   # Componentes UI compartidos
│   ├── types/        # Tipos compartidos
│   └── utils/        # Utilidades
├── stores/           # Stores de Pinia
├── router/           # Configuración de Vue Router
├── assets/           # Estilos, imágenes y recursos estáticos
└── main.ts           # Punto de entrada
```

### Alias de importación

| Alias        | Ruta            |
| ------------ | --------------- |
| `@/`         | `src/`          |
| `@app/`      | `src/app/`      |
| `@core/`     | `src/core/`     |
| `@features/` | `src/features/` |
| `@shared/`   | `src/shared/`   |
| `@stores/`   | `src/stores/`   |
| `@router/`   | `src/router/`   |
| `@assets/`   | `src/assets/`   |

### Convenciones

- **Composition API** con `<script setup lang="ts">` en todos los componentes Vue.
- Prohibido el uso de `any` — ESLint lo marca como error.
- Cada **feature** es un módulo independiente con sus propias vistas, componentes y composables.
- La capa **core** no depende de Vue ni de librerías externas.
- Documentación JSDoc en funciones, interfaces y stores exportados.

## Agregar una nueva feature

1. Crear carpeta en `src/features/<nombre-feature>/`.
2. Agregar vistas, componentes y composables dentro del módulo.
3. Registrar las rutas en `src/router/routes.ts`.
4. Crear stores específicos en `src/stores/` si es necesario.

## Licencia

Proyecto privado — todos los derechos reservados.
