import { readFile } from "node:fs/promises";
import path from "node:path";
import express from "express";
import { root } from "./shelf.js";

const app = express();

// "2019/physics set 1.txt" arrives as ["2019", "physics set 1.txt"], already decoded.
app.get("/papers/*name", async (req, res) => {
  const name = req.params.name.join("/");
  const text = await readFile(path.join(root, name), "utf8");
  res.type("text/plain").send(text);
});

app.listen(process.env.PORT, () => console.log("The papers are out"));
