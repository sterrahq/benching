export interface BenchOptions {
  runs?: number;
  warmupTime?: number;
  batchSize?: number;
}

export interface BenchResult {
  name: string;
  opsPerSec: number;
  meanMs: number;
  minMs: number;
  maxMs: number;
  p75Ms: number;
  p99Ms: number;
  moe: number; // Margin of Error
  rme: number; // Relative Margin of Error (%)
  samples: number;
}
