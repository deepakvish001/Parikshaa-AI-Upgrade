import { Worker } from "node:worker_threads";

let worker;

// The count of one year: { year, visits, cameBack }.
export function yearlyCount(year) {
  return new Promise((resolve, reject) => {
    if (worker === undefined) {
      worker = new Worker(new URL("./count-worker.js", import.meta.url));
      worker.setMaxListeners(0);
      worker.once("exit", () => (worker = undefined));
    }
    worker.once("message", resolve);
    worker.once("error", reject);
    worker.postMessage(year);
  });
}
