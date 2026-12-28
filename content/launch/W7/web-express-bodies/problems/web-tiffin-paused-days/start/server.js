import express from "express";
import { pauses } from "./pauses.js";

const app = express();
app.use(express.json());

app.get("/pauses", (req, res) => {
  res.json(pauses);
});

app.post("/pauses", (req, res) => {
  const { customer, date } = req.body;
  const pause = { id: pauses.length + 1, customer, date };
  pauses.push(pause);
  res.status(201).json(pause);
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
