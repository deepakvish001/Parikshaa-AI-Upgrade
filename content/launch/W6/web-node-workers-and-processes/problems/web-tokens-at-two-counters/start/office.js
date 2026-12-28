import cluster from "node:cluster";

const COUNTERS = 2;

// Runs once, in the first process.
export function openOffice() {
  for (let i = 0; i < COUNTERS; i += 1) cluster.fork();
}
