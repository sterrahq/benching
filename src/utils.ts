/**
 * Isomorphic performance.now()
 */
export const now = (() => {
  if (typeof globalThis.performance !== "undefined") {
    return () => globalThis.performance.now();
  }

  return () => Date.now();
})();

/**
 * Calculate loop overhead for a given batch size.
 * We subtract this from the result to get the *pure* function time.
 */
export function getLoopOverhead(batchSize: number): number {
  const t1 = now();

  for (let i = 0; i < batchSize; i++) {
    // Empty loop
  }

  return now() - t1;
}

/**
 * Calculates statistics.
 */
export function getStats(samples: number[]) {
  const n = samples.length;
  const sorted = [...samples].sort((a, b) => a - b);
  const sum = sorted.reduce((a, b) => a + b, 0);
  const mean = sum / n;

  // Standard Deviation
  const variance =
    sorted.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1 || 1);
  const sd = Math.sqrt(variance);

  // Standard Error & Margin of Error (95% CI)
  const sem = sd / Math.sqrt(n);
  const moe = sem * 1.96;
  const rme = (moe / mean) * 100; // Relative Error %

  // Percentiles
  const getPct = (p: number) => sorted[Math.floor(p * n)] || 0;

  return {
    mean,
    min: sorted[0],
    max: sorted[n - 1],
    p75: getPct(0.75),
    p99: getPct(0.99),
    moe,
    rme,
  };
}
