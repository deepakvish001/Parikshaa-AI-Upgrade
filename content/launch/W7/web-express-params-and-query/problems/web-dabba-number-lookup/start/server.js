import express from "express";
import { dabbas } from "./dabbas.js";

const app = express();

app.get("/dabbas", (req, res) => {
  res.json(dabbas);
});

app.get("/dabbas/:number", (req, res) => {
  const dabba = dabbas.find((d) => d.number === Number(req.params.number));
  if (dabba === undefined) return res.status(404).json({ error: "No such dabba" });
  res.json(dabba);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
