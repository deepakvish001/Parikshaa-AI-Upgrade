import express from "express";
import { dabbas } from "./dabbas.js";

const app = express();

app.get("/dabbas", (req, res) => {
  res.json(dabbas);
});

app.get("/dabbas/:number", (req, res) => {
  const number = parseInt(req.params.number, 10);
  if (Number.isNaN(number)) {
    return res.status(400).json({ error: "A dabba number has digits only" });
  }
  const dabba = dabbas.find((d) => d.number === number);
  if (dabba === undefined) return res.status(404).json({ error: "No such dabba" });
  res.json(dabba);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
