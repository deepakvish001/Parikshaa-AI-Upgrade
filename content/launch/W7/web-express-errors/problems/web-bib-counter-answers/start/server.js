import express from "express";
import { getRunner, giveBib, returnBib } from "./bibs.js";

const app = express();

app.get("/runners/:id", (req, res) => {
  const runner = getRunner(req.params.id);
  if (runner === null) return res.status(404).send("Runner not found");
  res.json(runner);
});

app.post("/runners/:id/bib", (req, res) => {
  const runner = giveBib(req.params.id);
  if (runner === false) return res.status(400).json({ message: "Not possible" });
  res.status(201).json(runner);
});

app.delete("/runners/:id/bib", (req, res) => {
  returnBib(req.params.id);
  res.status(204).end();
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: error.message });
});

app.listen(process.env.PORT, () => console.log("The bib counter is open"));
