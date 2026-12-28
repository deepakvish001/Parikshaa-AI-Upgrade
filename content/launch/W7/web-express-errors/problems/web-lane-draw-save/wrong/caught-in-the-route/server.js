import express from "express";
import { readDraw, saveDraw } from "./book.js";

const app = express();
app.use(express.json());

app.get("/draws/:heat", async (req, res) => {
  const draw = await readDraw(req.params.heat);
  if (draw === undefined) return res.status(404).json({ error: "No draw for this heat" });
  res.json(draw);
});

app.post("/draws", async (req, res) => {
  try {
    await saveDraw(req.body);
  } catch (error) {
    console.error(error);
  }
  res.status(201).json(req.body);
});

// The draws of a whole session at once: a list.
app.post("/sessions", async (req, res) => {
  await saveAll(req.body);
  res.status(201).json({ saved: req.body.length });
});

async function saveAll(draws) {
  for (const draw of draws) await saveDraw(draw);
}

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The draw desk is open"));
