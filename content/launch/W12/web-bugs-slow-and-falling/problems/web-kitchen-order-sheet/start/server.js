import express from "express";
import { allDishes } from "./dishes.js";
import { ops } from "./meter.js";
import { addOrder, ordersOf, sheetOf } from "./orders.js";
import { findDevotee } from "./people.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use("/ops", ops);

app.get("/api/dishes", async (req, res) => {
  res.json(await allDishes());
});

app.get("/api/days/:day/sheet", async (req, res) => {
  res.json(await sheetOf(req.params.day));
});

app.get("/api/devotees/:id/orders", async (req, res) => {
  const devotee = await findDevotee(Number(req.params.id));
  if (!devotee) return res.status(404).json({ error: "No such devotee" });
  res.json(await ordersOf(devotee._id));
});

app.post("/api/orders", async (req, res) => {
  const { error, order } = await addOrder(req.body ?? {});
  if (error) return res.status(400).json({ error });
  res.status(201).json(order);
});

app.listen(process.env.PORT, () => console.log("The kitchen is open"));
