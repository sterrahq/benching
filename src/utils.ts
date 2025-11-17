/**
 * High-resolution timer function.
 * Uses perfomance.now() if available.
 */
export function now() {
  return typeof performance !== "undefined" && performance.now
    ? performance.now()
    : Date.now();
}

/**
 * Calculate the Standard Deviation.
 */
export function calcSD(values: number[], mean: number) {
  const v = values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length;

  return Math.sqrt(v);
}

/**
 * Determine optimal batch size for fast synchornous functions.
 */
export function autoBatch(fn: () => void) {
  // Find a batch size that takes at least 1ms to execute.
  let count = 1;

  while (count < 1e7) {
    const t1 = now();

    for (let i = 0; i < count; i++) fn();

    const t2 = now();

    if (t2 - t1 > 1) return count;

    count *= 2;
  }

  return count;
}

/**
 * Check if the function is likely asynchornous.
 */
export function isAsyncFn(fn: Function) {
  return fn.constructor.name === "AsyncFunction";
}
