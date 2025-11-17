export interface BenchOptions {
  runs?: number; // number of measured runs (default: 100)
  warmup?: number; // warmup iterations (default: 5)
  log?: boolean; // log each measurement
  batch?: boolean; // auto-batch extremely fast synchonous functions (default: true)
}

export interface BenchResult {
  name: string;
  runs: number;
  totalMs: number;
  meanMs: number;
  sdMs: number;
  ci95: number;
  minMs: number;
  maxMs: number;
  opsPerSec: number;
}
