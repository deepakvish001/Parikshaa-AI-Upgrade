import express from "express";
import { meter } from "./mongo.js";
import { onePart, takePrices } from "./prices.js";

const app = express();
app.use(express.json());

app.get("/meter", (req, res) => res.json(meter));
app.use((req, res, next) => {
  meter.trips = 0;
  next();
});

app.post("/prices", async (req, res) => res.json(await takePrices(req.body.lines)));
app.get("/parts/:id", async (req, res) => {
  const part = await onePart(req.params.id);
  return part ? res.json(part) : res.status(404).json({ error: "No such part" });
});

app.listen(process.env.PORT, () => console.log("The price desk is open"));
