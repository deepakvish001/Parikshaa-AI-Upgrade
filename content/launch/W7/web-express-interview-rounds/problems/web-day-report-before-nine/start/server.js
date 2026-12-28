import express from "express";
import { dayReport } from "./report.js";
import { addSale, callsSoFar, renameConductor } from "./store.js";

const app = express();
app.use(express.json());

let callsOfLastReport = 0;

app.get("/report", async (req, res) => {
  const before = callsSoFar();
  const report = await dayReport(String(req.query.day));
  callsOfLastReport = callsSoFar() - before;
  res.json(report);
});

app.get("/calls", (req, res) => {
  res.json({ calls: callsOfLastReport });
});

app.post("/sales", (req, res) => {
  addSale(req.body);
  res.status(201).json(req.body);
});

app.put("/conductors/:id", (req, res) => {
  renameConductor(req.params.id, req.body.name);
  res.sendStatus(204);
});

app.listen(process.env.PORT);
