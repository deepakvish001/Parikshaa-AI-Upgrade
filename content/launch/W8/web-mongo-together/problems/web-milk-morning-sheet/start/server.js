import express from "express";
import { callsSoFar, db } from "./db.js";
import { saveSheet } from "./sheets.js";

const app = express();
app.use(express.json());

// What the sheets have brought since the server was started.
const today = { sheets: 0, added: 0, already: 0 };

app.post("/sheets", async (req, res) => {
  const { centre, lines } = req.body ?? {};
  const good = typeof centre === "string" && Array.isArray(lines) && lines.every((l) => typeof l?.slip === "string" && typeof l.litres === "number");
  if (!good) return res.status(400).json({ error: "not a sheet" });

  const answer = await saveSheet(centre, lines);
  today.sheets += 1;
  today.added += answer.added;
  today.already += answer.already;
  res.json(answer);
});

app.get("/today", (req, res) => {
  res.json({ ...today, calls: callsSoFar() });
});

app.get("/pours", async (req, res) => {
  res.json(await db.collection("pours").find().sort({ _id: 1 }).toArray());
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
