import type { BenchOptions, BenchResult } from "./types";
import { getLoopOverhead, getStats, now } from "./utils";

export async function bench(
  name: string,
  fn: () => void | Promise<void>,
  options: BenchOptions = {}
): Promise<BenchResult> {
  const runs = options.runs ?? 50;
  const warmupTime = options.warmupTime ?? 100;

  /**
   * Async Detectopn
   */

  const firstReturn = fn();
  const isAsync =
    firstReturn &&
    typeof (firstReturn as any).then === "function" &&
    typeof (firstReturn as any).catch === "function";

  if (isAsync) await firstReturn;

  /**
   * Auto-Batching Logic
   */

  let batchSize = options.batchSize || 1;

  // Only auto-scale batch size for synchronous functions.
  // Async functions usually have enough overhead that batch=1 is fine,
  // and Promise.all batching distorts the test.
  if (!options.batchSize && !isAsync) {
    const tStart = now();
    while (now() - tStart < 50) {
      // Spend 50ms finding the sweet spot
      const t1 = now();

      for (let i = 0; i < batchSize; i++) (fn as () => void)();

      const t2 = now();

      if (t2 - t1 > 5) break; // If a batch takes > 5ms, it's good

      batchSize *= 2;
    }
  }

  /**
   * Warmup
   */

  const warmupEnd = now() + warmupTime;

  while (now() < warmupEnd) {
    if (isAsync) await fn();
    else {
      for (let i = 0; i < batchSize; i++) (fn as () => void)();
    }
  }

  /**
   * Measure Overhead for Sync only
   */

  const overhead = isAsync ? 0 : getLoopOverhead(batchSize);

  /**
   * Main Execution Loop
   */
  const samples: number[] = [];

  for (let i = 0; i < runs; i++) {
    const t1 = now();

    if (isAsync) {
      await fn();
    } else {
      for (let j = 0; j < batchSize; j++) (fn as () => void)();
    }

    const t2 = now();

    // Subtract overhead (clamped to 0 to avoid negative numbers on fast machines)
    const rawElapsed = t2 - t1;
    const netElapsed = Math.max(0, rawElapsed - overhead);

    // Store time per ONE operation only
    samples.push(netElapsed / batchSize);
  }

  /**
   * Calculate Result
   */
  const stats = getStats(samples);

  return {
    name,
    opsPerSec: 1000 / stats.mean,
    meanMs: stats.mean,
    minMs: stats.min,
    maxMs: stats.max,
    p75Ms: stats.p75,
    p99Ms: stats.p99,
    moe: stats.moe,
    rme: stats.rme,
    samples: runs,
  };
}
