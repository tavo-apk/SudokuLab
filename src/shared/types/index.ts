/**
 * Shared type definitions used across multiple layers.
 */

/** Nullable wrapper for optional values */
export type Nullable<T> = T | null

/** Async function signature */
export type AsyncFn<TArgs extends unknown[] = [], TReturn = void> = (
  ...args: TArgs
) => Promise<TReturn>
