/**
 * Parse string to JSON.
 * @param {string} input to parse.
 * @returns {any} value parsed as JSON.
 */
export function string2Json<T = unknown>(input: string): T {
  try {
    return JSON.parse(input)
  } catch (_) {
    return input as unknown as T
  }
}

/**
 * Parse JSON to string.
 * @param {any} input to stringify.
 * @returns {string} Input value stringified.
 */
export function json2String<T = unknown>(input: T): string {
  try {
    if (typeof input === 'string') return input

    return JSON.stringify(input)
  } catch (_) {
    return input as unknown as string
  }
}

/**
 * Verify if a value is *null* or *undefined*.
 * @param {unknown} input to verify.
 * @returns {boolean} *true* if is *null* or *undefined*.
 */
export function isNil<T = unknown>(input: T): boolean {
  return input === null || input === undefined
}

/**
 * Verify if a value is *null*, *undefined* or empty.
 * @param input to verify.
 * @returns {boolean} *true* if is *null*, *undefined* or empty.
 */
export function isEmpty(input: any): boolean {
  return json2String(input) === '{}'
}
