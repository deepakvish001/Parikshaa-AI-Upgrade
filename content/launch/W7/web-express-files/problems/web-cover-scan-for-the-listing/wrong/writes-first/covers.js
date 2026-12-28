import { randomUUID } from "node:crypto";
import { rename, writeFile } from "node:fs/promises";
import path from "node:path";
import express, { Router } from "express";
import { folder, LIMIT } from "./settings.js";

const covers = Router();

/** The kind of a file by its first bytes, or undefined. */
function kindOf(bytes) {
  const start = bytes.toString("latin1", 0, 12);
  if (start.startsWith("%PDF-")) return { type: "application/pdf", ending: "pdf" };
  if (/^GIF8[79]a/.test(start)) return { type: "image/gif", ending: "gif" };
  if (start.startsWith("RIFF") && start.slice(8) === "WEBP") return { type: "image/webp", ending: "webp" };
}

// Every body is read, whatever its Content-Type says, and never more than LIMIT bytes of it.
covers.post("/", express.raw({ type: () => true, limit: LIMIT }), async (req, res) => {
  const bytes = req.body ?? Buffer.alloc(0);
  const id = randomUUID();
  await writeFile(path.join(folder, id), bytes);

  const kind = kindOf(bytes);
  if (!kind) return res.status(415).json({ error: "Not a cover" });

  const name = `${id}.${kind.ending}`;
  await rename(path.join(folder, id), path.join(folder, name));
  res.status(201).location(`/covers/${name}`).json({ name, type: kind.type, bytes: bytes.length });
});

covers.get("/:name", (req, res, next) => {
  const headers = { "X-Content-Type-Options": "nosniff" };
  res.sendFile(req.params.name, { root: folder, headers }, (err) => {
    if (!err) return;
    if (res.headersSent || !(err.status < 500)) return next(err);
    res.status(404).json({ error: "No such cover" });
  });
});

covers.use((err, req, res, next) => {
  if (err.type !== "entity.too.large") return next(err);
  res.status(413).json({ error: "Too big" });
});

export default covers;
