import express from "express";
import { areas } from "./areas.js";

const app = express();

app.get("/areas/:area/buildings", (req, res) => {
  const area = areas.find((a) => a.name === req.params.area);
  if (area === undefined) return res.status(404).json({ error: "No such area" });
  res.json(
    area.buildings.map((b) => ({
      name: b.name,
      link: `/areas/${encodeURIComponent(area.name)}/buildings/${encodeURIComponent(b.name)}`,
    })),
  );
});

app.get("/areas/:area/buildings/:building", (req, res) => {
  const area = areas.find((a) => a.name === decodeURIComponent(req.params.area));
  if (area === undefined) return res.status(404).json({ error: "No such area" });
  const building = area.buildings.find((b) => b.name === decodeURIComponent(req.params.building));
  if (building === undefined) return res.status(404).json({ error: "No such building in this area" });
  res.json(building);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
