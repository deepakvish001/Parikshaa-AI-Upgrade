import { Router } from "express";
import { findPrint, printer, startPrint } from "./printer.js";

export const prints = Router();

prints.post("/prints", (req, res) => {
  const { school, passes } = req.body ?? {};
  if (typeof school !== "string" || school.trim() === "") {
    return res.status(400).json({ error: "Which school is it for?" });
  }
  if (!Number.isInteger(passes) || passes < 1 || passes > 2000) {
    return res.status(400).json({ error: "passes must be a whole number from 1 to 2000" });
  }
  const print = startPrint(school, passes);
  res.status(202).location(`/prints/${print.id}`).json(print);
});

// Finds the print for both routes below, or answers 404.
function withPrint(req, res, next) {
  res.locals.print = findPrint(Number(req.params.id));
  if (!res.locals.print) return res.status(404).json({ error: "No such print" });
  next();
}

prints.get("/prints/:id", withPrint, (req, res) => {
  res.json(res.locals.print);
});

prints.get("/prints/:id/events", withPrint, (req, res) => {
  const { print } = res.locals;
  res.set({ "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });

  const send = (state) => {
    res.write(`data: ${JSON.stringify(state)}\n\n`);
    if (state.done) res.end();
  };
  const onProgress = (state) => {
    if (state.id === print.id) send(state);
  };

  res.flushHeaders();
  if (print.done) return send(print);
  printer.on("progress", onProgress);
  // Comes when we end the answer, and also when the page goes away.
  res.on("close", () => printer.off("progress", onProgress));
});
