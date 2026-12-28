import { Router } from "express";
import { printer } from "./printer.js";

// Pages played by the server itself: each opens /prints/:id/events and writes down what it sees.
export const pages = Router();
const open = new Map();

// Waits until something is true, but never longer than a second.
async function until(isTrue) {
  const end = Date.now() + 1000;
  while (!isTrue() && Date.now() < end) await new Promise((next) => setTimeout(next, 5));
}

async function read(page, print) {
  try {
    const answer = await fetch(`http://127.0.0.1:${process.env.PORT}/prints/${print}/events`, { signal: page.leave.signal });
    page.status = answer.status;
    page.type = answer.headers.get("content-type");
    page.cache = answer.headers.get("cache-control");
    let text = "";
    for await (const piece of answer.body.pipeThrough(new TextDecoderStream())) {
      const events = (text + piece).split("\n\n");
      text = events.pop();
      page.events.push(...events.map(dataOf));
    }
    page.ended = true;
  } catch {
    // The page has left, or the line broke.
  }
}

function dataOf(event) {
  const data = event.split("\n").filter((line) => line.startsWith("data:")).map((line) => line.slice(5)).join("\n");
  try {
    return JSON.parse(data);
  } catch {
    return event;
  }
}

// POST /pages/office { "print": 1 }: the page "office" opens the stream and gets its first event.
pages.post("/:name", async (req, res) => {
  const page = { status: null, type: null, cache: null, events: [], ended: false, leave: new AbortController() };
  open.set(req.params.name, page);
  read(page, req.body.print);
  await until(() => page.events.length > 0 || page.ended);
  res.status(204).end();
});

// GET /pages/office?events=3: what it has seen. Waits a little for so many events, and with &ended=true for the end.
pages.get("/:name", async (req, res) => {
  const page = open.get(req.params.name);
  await until(() => page.events.length >= Number(req.query.events ?? 0) && (page.ended || req.query.ended !== "true"));
  const { leave, ...seen } = page;
  res.json(seen);
});

// DELETE /pages/office: the page is closed in the middle of the stream.
pages.delete("/:name", async (req, res) => {
  const before = printer.listenerCount("progress");
  open.get(req.params.name).leave.abort();
  await until(() => printer.listenerCount("progress") < before);
  res.status(204).end();
});
