import express from "express";
import { fill } from "./data.js";
import { readMeter, startMeter } from "./db.js";
import { addPart, partsFor, partsWith, prepare, renamePart } from "./parts.js";

const app = express();
app.use(express.json());

app.get("/meter", async (req, res) => {
  const { looked, queries } = await readMeter();
  res.json({ looked, keys: queries.reduce((sum, query) => sum + query.keys, 0), queries });
});
app.use((req, res, next) => {
  startMeter();
  next();
});

app.get("/parts", async (req, res) => {
  const { model, word } = req.query;
  res.json(model ? await partsFor(model) : await partsWith(word));
});
app.post("/parts", async (req, res) => res.status(201).json(await addPart(req.body)));
app.patch("/parts/:id", async (req, res) => {
  const part = await renamePart(req.params.id, req.body.name);
  if (part) res.json(part);
  else res.status(404).json({ error: "No such part" });
});

await fill();
await prepare();
app.listen(process.env.PORT, () => console.log("The parts counter is open"));
