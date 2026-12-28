import express from "express";
import { areas } from "./areas.js";

const app = express();

app.get("/areas/:area/buildings", (req, res) => {
  const area = areas.find((a) => a.name === req.params.area);
  if (area === undefined) return res.status(404).json({ error: "No such area" });
  res.json(
    area.buildings.map((b) => ({
      name: b.name,
      link: `/areas/${area.name}/buildings/${b.name}`,
    })),
  );
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
