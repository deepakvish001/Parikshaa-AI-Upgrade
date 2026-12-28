import { readFile } from "node:fs/promises";
import path from "node:path";
import express from "express";
import { folderOf } from "./shelf.js";

export const reports = express.Router();

/** The whole path of a file inside this folder, or null if the name leads out of it. */
function pathInside(folder, name) {
  if (typeof name !== "string") return null;
  const file = path.resolve(folder, name);
  return file.startsWith(folder + path.sep) ? decodeURIComponent(file) : null;
}

// GET /reports/file?name=scans/x-ray.txt gives a file from the folder of the patient who asks.
reports.get("/reports/file", async (req, res) => {
  const file = pathInside(folderOf(req.patient.id), req.query.name);
  // Not there, a folder, a name no file can have: for the caller it is all the same.
  const content = file && (await readFile(file).catch(() => null));
  if (!content) return res.status(404).json({ error: "No such report" });

  res.set("X-Content-Type-Options", "nosniff");
  res.attachment(path.basename(file)).send(content);
});
