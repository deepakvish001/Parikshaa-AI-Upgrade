import express from "express";
import { makeBill, readBill } from "./bills.js";
import { db, meter } from "./db.js";

const app = express();
app.use(express.json());

app.get("/meter", (req, res) => res.json(meter));
app.use((req, res, next) => {
  meter.trips = 0;
  next();
});

app.post("/bills", async (req, res) => {
  const bill = await makeBill(req.body);
  if (bill) res.status(201).json(bill);
  else res.status(400).json({ error: "No such part" });
});

app.get("/bills/:no", async (req, res) => {
  const bill = await readBill(req.params.no);
  if (bill) res.json(bill);
  else res.status(404).json({ error: "No such bill" });
});

// A part gets a new price or a new name.
app.patch("/parts/:id", async (req, res) => {
  const part = await db.collection("parts").findOneAndUpdate({ _id: req.params.id }, { $set: req.body }, { returnDocument: "after" });
  if (part) res.json(part);
  else res.status(404).json({ error: "No such part" });
});

app.listen(process.env.PORT, () => console.log("The parts counter is open"));
