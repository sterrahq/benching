import { runBenchmarks } from "../src";

const data = Array.from({ length: 1000 }, () => Math.random());

runBenchmarks({
  // Synchronous Task
  "Array.reduce": () => {
    data.reduce((acc, curr) => acc + curr, 0);
  },

  // Native Loop
  "For Loop": () => {
    let sum = 0;
    for (let i = 0; i < data.length; i++) sum += data[i];
  },

  // Asynchronous Task (Detected automatically)
  "Async Wait": async () => {
    await new Promise((r) => setTimeout(r, 1));
  },
});
