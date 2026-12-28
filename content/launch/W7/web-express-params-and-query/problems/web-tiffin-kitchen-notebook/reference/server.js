import express from "express";
import { menus, notes } from "./notebook.js";

const app = express();

app.get("/menus{/:day}", (req, res) => {
  const { day } = req.params;
  if (day === undefined) return res.json(menus);
  if (!Object.hasOwn(menus, day)) return res.status(404).json({ error: "No such day" });
  res.json(menus[day]);
});

app.get("/notes{/*path}", (req, res) => {
  let place = notes;
  for (const name of req.params.path ?? []) {
    const isPage = typeof place === "string";
    if (isPage || !Object.hasOwn(place, name)) {
      return res.status(404).json({ error: "Not in the notebook" });
    }
    place = place[name];
  }

  if (typeof place === "string") return res.json({ text: place });
  res.json({ names: Object.keys(place) });
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
