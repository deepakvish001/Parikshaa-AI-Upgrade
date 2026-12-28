import { Worker } from "node:worker_threads";

// The count of one year: { year, visits, cameBack }.
export function yearlyCount(year) {
  return new Promise((resolve, reject) => {
    // A worker for this call alone, so its answer cannot go to anybody else.
    const worker = new Worker(new URL("./count-worker.js", import.meta.url), { workerData: year });
    worker.on("message", resolve);
    worker.on("error", reject);
  });
}
