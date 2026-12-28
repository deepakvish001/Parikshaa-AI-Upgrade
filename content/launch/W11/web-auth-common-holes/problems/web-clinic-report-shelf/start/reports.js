import { readFile } from "node:fs/promises";
import path from "node:path";
import express from "express";
import { folderOf } from "./shelf.js";

export const reports = express.Router();

// GET /reports/file?name=scans/x-ray.txt gives a file from the folder of the patient who asks.
reports.get("/reports/file", async (req, res) => {
  const file = path.join(folderOf(req.patient.id), req.query.name);
  try {
    const content = await readFile(file);
    res.type(path.extname(file)).send(content);
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
    res.status(404).json({ error: "No such report" });
  }
});
