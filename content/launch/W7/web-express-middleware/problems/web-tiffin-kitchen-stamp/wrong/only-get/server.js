import express from "express";
import { lids } from "./lids.js";

const app = express();

app.get("/{*address}", (req, res, next) => {
  res.set("X-Kitchen", "Annapurna");
  if (req.method !== "GET") console.log("Changed:", req.method, req.url);
  next();
});

app.get("/lids", (req, res) => {
  res.json(lids);
});

app.get("/lids/:number", (req, res) => {
  const lid = lids.find((l) => String(l.number) === req.params.number);
  if (!lid) return res.status(404).json({ error: "No such lid" });
  res.json(lid);
});

app.post("/lids/:number/printed", (req, res) => {
  const lid = lids.find((l) => String(l.number) === req.params.number);
  if (!lid) return res.status(404).json({ error: "No such lid" });
  lid.printed = true;
  res.sendStatus(204);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
