import express from "express";
import { fares, passes, places } from "./data.js";

const app = express();

app.get("/fares", (req, res) => {
  res.json(fares);
});

app.get("/passes/:no", (req, res) => {
  const pass = passes.get(req.params.no);
  if (!pass) return res.status(404).json({ error: "Not found" });
  res.json(pass);
});

app.get("/buses/:no/place", (req, res) => {
  const place = places.get(req.params.no);
  if (!place) return res.status(404).json({ error: "Not found" });
  res.json(place);
});

app.use(express.static("public"));

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(process.env.PORT, () => console.log("The bus site is open"));
