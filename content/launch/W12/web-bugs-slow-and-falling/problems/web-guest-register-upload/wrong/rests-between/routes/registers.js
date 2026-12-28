import { Router } from "express";
import { readGuests } from "../book.js";
import { guestCounter } from "../count.js";
import { months, pathOf, save } from "../shelf.js";
import { seenTwice } from "../twice.js";

const LARGEST = 50 * 1024 * 1024;

export const registers = Router();

registers.param("month", (req, res, next, month) => {
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return res.status(404).json({ error: "A month looks like 2026-11" });
  next();
});

function rightSize(req, res, next) {
  const size = Number(req.get("content-length"));
  if (!(size > 0)) return res.status(400).json({ error: "The register is empty" });
  if (size > LARGEST) return res.status(413).json({ error: "A register has at most 50 MB" });
  if (!req.is("text/plain")) return res.status(415).json({ error: "Send the register as plain text" });
  next();
}

async function onShelf(req, res, next) {
  if (!(await months()).includes(req.params.month)) return res.status(404).json({ error: "No register for this month" });
  next();
}

registers.get("/", async (req, res) => res.json(await months()));

registers.post("/:month", rightSize, async (req, res) => {
  const { month } = req.params;
  const counter = guestCounter();
  async function* counted() {
    for await (const piece of req) {
      counter.add(piece);
      yield piece;
    }
  }
  await save(month, counted());
  res.status(201).json({ month, ...counter.total() });
});

registers.get("/:month", onShelf, (req, res) => {
  res.type("text/plain").sendFile(pathOf(req.params.month));
});

registers.get("/:month/twice", onShelf, async (req, res) => {
  res.json(await seenTwice(await readGuests(pathOf(req.params.month))));
});
