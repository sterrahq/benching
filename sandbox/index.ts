import { bench, compare, report } from "../src";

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
