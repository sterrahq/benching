import type { BenchOptions, BenchResult } from "./types";
import { autoBatch, calcSD, isAsyncFn, now } from "./utils";

export async function bench(
  name: string,
  fn: () => void | Promise<void>,
  options: BenchOptions = {}
): Promise<BenchResult> {
  const runs = options.runs ?? 100;
  const warmup = options.warmup ?? 5;
  const useBatch = options.batch ?? true;
  const isAsync = isAsyncFn(fn);

  let batchSize = 1;

  /**
   * Warmup for JIT compilation.
   */
  for (let i = 0; i < warmup; i++) await fn();

  if (useBatch && !isAsync) {
    batchSize = autoBatch(fn as () => void);
  }

  const times: number[] = [];

  for (let i = 0; i < runs; i++) {
    const t1 = now();

    if (isAsync) {
      await fn();
    } else {
      for (let j = 0; j < batchSize; j++) fn();
    }

    const ms = now() - t1;
    const perOp = ms / batchSize;

    times.push(perOp);

    if (options.log) {
      console.log(`${name} run ${i}: ${perOp.toFixed(4)}ms`);
    }
  }

  const total = times.reduce((a, b) => a + b, 0);
  const mean = total / runs;
  const sd = calcSD(times, mean);

  /**
   * Calculate Margin of Error (ME) for 95% Confidence Interval
   */
  const ci95 = 1.96 * (sd / Math.sqrt(runs));

  return {
    name,
    runs,
    totalMs: total,
    meanMs: mean,
    sdMs: sd,
    ci95,
    minMs: Math.min(...times),
    maxMs: Math.max(...times),
    opsPerSec: 1000 / mean,
  };
}
