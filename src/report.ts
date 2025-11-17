import { BenchResult } from "./types";

function fmt(ms: number) {
  if (ms < 0.01) return `${(ms * 1000).toFixed(2)}µs`;
  if (ms < 1) return `${ms.toFixed(3)}ms`;
  return `${ms.toFixed(2)}ms`;
}

export function report(r: BenchResult) {
  console.log(`\nPicoBench — **${r.name}**`);
  console.log(
    `Runs:        ${r.runs} (Batch Size: ${
      r.runs * (r.totalMs / r.meanMs) > r.runs
        ? Math.round(r.totalMs / r.meanMs)
        : 1
    })`
  );
  console.log(`Mean:        ${fmt(r.meanMs)} **± ${fmt(r.ci95)}** (95% CI)`);
  console.log(`Std Dev:     ${fmt(r.sdMs)}`);
  console.log(`Min/Max:     ${fmt(r.minMs)} / ${fmt(r.maxMs)}`);
  console.log(`**Ops/sec:** ${r.opsPerSec.toFixed(2)}`);
  console.log("");
}

export function compare(results: BenchResult[]) {
  console.log("\nPicoBench Comparison:");
  const sorted = [...results].sort((a, b) => b.opsPerSec - a.opsPerSec);
  const fastest = sorted[0];

  for (const r of sorted) {
    const ratio = (fastest.opsPerSec / r.opsPerSec).toFixed(2);
    console.log(
      `${r.name.padEnd(20)}  ${r.opsPerSec
        .toFixed(2)
        .padStart(12)} ops/sec   **x${ratio}**`
    );
  }
  console.log("");
}
