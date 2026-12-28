import cluster from "node:cluster";
import { readBook, writeDown } from "./book.js";

const COUNTERS = 2;
let last = 0;

async function answer(question, counter) {
  if (question.want === "list") return readBook();
  last += 1; // Before the first await, so that no other question gets the same number.
  const line = { token: last, name: question.name, counter };
  await writeDown(line);
  return line;
}

// Runs once, in the first process.
export function openOffice() {
  for (let i = 0; i < COUNTERS; i += 1) cluster.fork();
  cluster.on("exit", () => cluster.fork());
  cluster.on("message", async (worker, { id, question }) => {
    const value = await answer(question, worker.id);
    if (worker.isConnected()) worker.send({ id, value });
  });
}
