import express from "express";
import { menus, notes } from "./notebook.js";

const app = express();

app.get("/menus", (req, res) => {
  res.json(menus);
});

app.get("/notes/:section/:page", (req, res) => {
  const text = notes[req.params.section]?.[req.params.page];
  if (text === undefined) return res.status(404).json({ error: "Not in the notebook" });
  res.json({ text });
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
