/**
 * Core layer barrel export.
 * Domain entities, interfaces, and application types.
 */
export type { BaseEntity } from '@core/domain/entities/BaseEntity'
export type { Repository } from '@core/domain/interfaces/Repository'
export { fail, ok, type Result } from '@core/application/types/Result'
export * from '@core/domain/sudoku'
export * from '@core/application/sudoku'
