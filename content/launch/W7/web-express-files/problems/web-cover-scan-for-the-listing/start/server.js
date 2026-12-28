import { mkdirSync } from "node:fs";
import { readdir } from "node:fs/promises";
import express from "express";
import covers from "./covers.js";
import { folder } from "./settings.js";

mkdirSync(folder, { recursive: true });

const app = express();
app.use("/covers", covers);

// What lies on the disk now.
app.get("/folder", async (req, res) => {
  res.json({ files: await readdir(folder) });
});

app.listen(process.env.PORT, () => console.log("Covers are welcome"));
