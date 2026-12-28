import { readFile } from "node:fs/promises";
import path from "node:path";
import express from "express";
import { root } from "./shelf.js";

const app = express();
const NOTHING_THERE = ["ENOENT", "EISDIR", "ENOTDIR", "ENAMETOOLONG"];

/** The whole path of a paper, or null when the name leads out of the folder. */
function placeOf(name) {
  if (name.includes("\0")) return null;
  const file = path.resolve(root, name);
  return file.startsWith(root + path.sep) ? decodeURIComponent(file) : null;
}

app.get("/papers/*name", async (req, res) => {
  const file = placeOf(req.params.name.join("/"));
  if (file === null) return res.status(400).json({ error: "Bad paper name" });

  try {
    res.type("text/plain").send(await readFile(file, "utf8"));
  } catch (err) {
    if (!NOTHING_THERE.includes(err.code)) throw err;
    res.status(404).json({ error: "No such paper" });
  }
});

app.listen(process.env.PORT, () => console.log("The papers are out"));
