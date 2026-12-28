import { writeFile } from "node:fs/promises";
import path from "node:path";
import express, { Router } from "express";
import { folder } from "./settings.js";

const covers = Router();

// The first version: it believes the phone's words for the kind and for the name.
covers.post("/", express.raw({ type: "image/*" }), async (req, res) => {
  const name = req.get("x-file-name") ?? "cover.gif";
  await writeFile(path.join(folder, name), req.body ?? "");
  res.status(201).json({ name });
});

export default covers;
