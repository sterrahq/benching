<div align="center">
  <h2>Pico Bench</h2>
  <p>Super tiny benchmarking library.</p>
</div>

### What Is It?

Pico Bench is a minimal micro-benchmarking utility for JavaScript and TypeScript environments (Node.js and browser).

### Install

```bash
npm install @sterra/pico-bench
```

### Usage Example

This example demonstrates how to benchmark synchronous array manipulation and an asynchronous simulated API call.

```ts
import { bench, compare, report } from "@sterra/pico-bench";

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const r1 = await bench("Array Push", () => {
    const arr = [];
    arr.push(1);
  });

  report(r1);

  const r2 = await bench("New Array", () => {
    const arr = [1];
  });

  report(r2);

  const r3 = await bench("Math Calc", () => {
    Math.sqrt(999 * 0.5);
  });

  report(r3);

  compare([r1, r2, r3]);

  console.log("========");

  const r4 = await bench("API Call Simulation (5ms)", async () => {
    await delay(5);
  });

  report(r4);
}

main();
```

### API Reference

`bench(name: string, fn: () => void | Promise<void>, options?: BenchOptions): Promise<BenchResult>`

The core benchmarking function. It executes the function `fn` repeatedly and collects timing data.

- **name**: `string` - A descriptive name for the benchmark.
- **fn**: `() => void | Promise<void>` - The function to be measured.
- **options**: `BenchOptions` - Optional configuration.

`BenchOptions`

- **runs**: `number` - The number of measured runs. (Default: 100)
- **warmup**: `number` - The number of warmup iterations to prime the JIT compiler. (Default: 5)
- **log**: `boolean` - If true, logs the result of each individual run. (Default: false)
- **batch**: `boolean` - Enables auto-batching for fast **synchronous** functions. (Default: true)

`BenchResult`

- **name**: `string` - Benchmark name.
- **runs**: `number` - Total number of measured runs.
- **meanMs**: `number` - Average time per operation (ms).
- **sdMs**: `number` - Sandard Deviation (ms).
- **ci95**: `number` - 95% Confidence Interval Margin of Error (ms).
- **opsPerSec**: `number` - Operations execurate per second (`1000/meanMs`).

`report(r: BenchResult): void`

Prints a detailed, formated report of a single `BenchResult` to the console.

`compare(results: BenchResult[]): void`

Takes an array of results, sorts them by ops/sec, and prints a comparison table showing the relative speed against the fastest benchmark.
