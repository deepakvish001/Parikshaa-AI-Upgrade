import { readFile } from "node:fs/promises";
import path from "node:path";
import express from "express";
import { folderOf } from "./shelf.js";

export const reports = express.Router();

/** The whole path of a file inside this folder, with every ../ taken out of the name. */
function pathInside(folder, name) {
  if (typeof name !== "string") return null;
  return path.join(folder, name.replaceAll("../", ""));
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
