import { bench } from "./bench";
import type { BenchResult } from "./types";

/**
 * Formatting helper for the CLI
 */
const fmt = (n: number) =>
  new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 }).format(n);

export async function runBenchmarks(
  scenarios: Record<string, () => void | Promise<void>>
) {
  const results: BenchResult[] = [];
  const names = Object.keys(scenarios);
  const maxNameLen = Math.max(...names.map((n) => n.length));

  console.log(`\nRunning ${names.length} benchmarks...\n`);

  for (const [name, fn] of Object.entries(scenarios)) {
    console.log(`• ${name.padEnd(maxNameLen)} ... `);

    const result = await bench(name, fn);
    results.push(result);

    console.log(
      `\r✓ ${name.padEnd(maxNameLen)}  ${fmt(
        Math.round(result.opsPerSec)
      )} ops/sec\n`
    );
  }

  console.log("\n" + "-".repeat(80));
  console.log(
    `${"Task".padEnd(maxNameLen)} | Ops/Sec       | Average   | Margin    | P99`
  );
  console.log("-".repeat(80));

  results.sort((a, b) => b.opsPerSec - a.opsPerSec);

  results.forEach((r) => {
    const ops = fmt(Math.round(r.opsPerSec)).padEnd(13);
    const mean = `${r.meanMs.toFixed(4)}ms`.padEnd(9);
    const rme = `±${r.rme.toFixed(2)}%`.padEnd(9);
    const p99 = `${r.p99Ms.toFixed(4)}ms`;

    console.log(
      `${r.name.padEnd(maxNameLen)} | ${ops} | ${mean} | ${rme} | ${p99}`
    );
  });

  console.log("-".repeat(80) + "\n");
}
