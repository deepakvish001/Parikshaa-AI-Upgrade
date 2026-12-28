import cluster from "node:cluster";
import { readBook, writeDown } from "./book.js";

const COUNTERS = 2;

async function answer(question, counter) {
  if (question.want === "list") return readBook();
  const line = { token: readBook().length + 1, name: question.name, counter };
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
