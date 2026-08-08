/**
 * Result type for operations that can succeed or fail explicitly.
 * Encourages explicit error handling without throwing exceptions.
 *
 * @typeParam T - Success payload type
 * @typeParam E - Error type (defaults to string message)
 */
export type Result<T, E = string> = { success: true; data: T } | { success: false; error: E }

/**
 * Creates a successful Result.
 *
 * @param data - Success payload
 */
export function ok<T>(data: T): Result<T> {
  return { success: true, data }
}

/**
 * Creates a failed Result.
 *
 * @param error - Error description or object
 */
export function fail<E = string>(error: E): Result<never, E> {
  return { success: false, error }
}
