import express from "express";
import { lids } from "./lids.js";

const app = express();

app.use((req, res, next) => {
  if (req.method !== "GET") console.log("Changed:", req.method, req.url);
  next();
});

app.get("/lids", (req, res) => {
  res.set("X-Kitchen", "Annapurna");
  res.json(lids);
});

app.get("/lids/:number", (req, res) => {
  res.set("X-Kitchen", "Annapurna");
  const lid = lids.find((l) => String(l.number) === req.params.number);
  if (!lid) return res.status(404).json({ error: "No such lid" });
  res.json(lid);
});

app.post("/lids/:number/printed", (req, res) => {
  res.set("X-Kitchen", "Annapurna");
  const lid = lids.find((l) => String(l.number) === req.params.number);
  if (!lid) return res.status(404).json({ error: "No such lid" });
  lid.printed = true;
  res.sendStatus(204);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
