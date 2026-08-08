/**
 * Formats a date string to a localized display format.
 *
 * @param isoDate - ISO 8601 date string
 * @param locale - BCP 47 locale identifier (defaults to es-MX)
 * @returns Formatted date string
 */
export function formatDate(isoDate: string, locale = 'es-MX'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(isoDate))
}

/**
 * Creates a debounced version of a function.
 *
 * @param fn - Function to debounce
 * @param delayMs - Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<TArgs extends unknown[]>(
  fn: (...args: TArgs) => void,
  delayMs: number,
): (...args: TArgs) => void {
  let timeoutId: ReturnType<typeof setTimeout> | undefined

  return (...args: TArgs): void => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId)
    }

    timeoutId = setTimeout(() => fn(...args), delayMs)
  }
}
