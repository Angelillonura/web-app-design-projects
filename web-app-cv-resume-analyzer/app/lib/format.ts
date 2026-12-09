/**
 * Convert a file size in bytes to a human‑readable string using KB, MB, or GB.
 * Uses base 1024 units. Outputs up to 2 decimal places, trimming trailing zeros.
 *
 * Examples:
 *  - formatSize(0) => "0 KB"
 *  - formatSize(512) => "0.5 KB"
 *  - formatSize(2048) => "2 KB"
 *  - formatSize(5_242_880) => "5 MB"
 */
export function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    throw new Error("formatSize: bytes must be a non-negative finite number");
  }

  const KB = 1024;
  const MB = KB * 1024;
  const GB = MB * 1024;

  // Always express in KB or higher per requirement (KB, MB, GB)
  if (bytes < MB) {
    return `${trimDecimals(bytes / KB)} KB`;
  }
  if (bytes < GB) {
    return `${trimDecimals(bytes / MB)} MB`;
  }
  return `${trimDecimals(bytes / GB)} GB`;
}

function trimDecimals(value: number): string {
  // Keep up to 2 decimals, remove trailing zeros and possible dangling dot
  return value
    .toFixed(2)
    .replace(/\.00$/, "")
    .replace(/(\.\d)0$/, "$1");
}

export default formatSize;

export const generateUUID = () => crypto.randomUUID();
