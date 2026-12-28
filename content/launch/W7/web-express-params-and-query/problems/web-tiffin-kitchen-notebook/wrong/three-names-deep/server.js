import express from "express";
import { menus, notes } from "./notebook.js";

const app = express();

app.get("/menus{/:day}", (req, res) => {
  const { day } = req.params;
  if (day === undefined) return res.json(menus);
  if (!Object.hasOwn(menus, day)) return res.status(404).json({ error: "No such day" });
  res.json(menus[day]);
});

app.get("/notes{/:first}{/:second}{/:third}", (req, res) => {
  const { first, second, third } = req.params;
  let place = notes;
  for (const name of [first, second, third].filter((name) => name !== undefined)) {
    if (typeof place === "string" || !Object.hasOwn(place, name)) {
      return res.status(404).json({ error: "Not in the notebook" });
    }
    place = place[name];
  }

  if (typeof place === "string") return res.json({ text: place });
  res.json({ names: Object.keys(place) });
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
