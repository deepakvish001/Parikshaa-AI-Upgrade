import { setTimeout as wait } from "node:timers/promises";

// The book of printed labels. Its line stays open, and keeps the program alive, until `close` is done.
export function openDatabase({ stuck = false } = {}) {
  const line = setInterval(() => {}, 1000);
  const database = {
    state: "still open",
    timesClosed: 0,
    async save(label) {
      await wait(10);
      if (database.state !== "still open") throw new Error(`label ${label} came after closing`);
    },
    /** Takes a moment. When the line is stuck, it never ends. */
    async close() {
      database.timesClosed += 1;
      database.state = "not closed to the end";
      await (stuck ? new Promise(() => {}) : wait(50));
      database.state = "closed";
      clearInterval(line);
    },
  };
  return database;
}
