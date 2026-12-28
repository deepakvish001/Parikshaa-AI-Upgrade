import { createServer } from "node:http";
import { setTimeout as wait } from "node:timers/promises";

// The desk's server. POST /labels/4 prints a label: the first half at once, the rest when it is in the book.
export function openDesk(database) {
  return createServer(async (req, res) => {
    if (req.method !== "POST") return res.end("The desk is open\n");
    const label = req.url.split("/")[2];
    res.write(`Label ${label}: from Kochi `);
    // The printer has a paper jam at label 13, and nobody is there to mend it.
    if (label === "13") return;
    await wait(150);
    try {
      await database.save(label);
      res.end("to Kollam\n");
    } catch {
      res.destroy();
    }
  });
}
