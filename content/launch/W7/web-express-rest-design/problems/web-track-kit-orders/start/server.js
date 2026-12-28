import express from "express";
import { ordersOf, saveOrder } from "./orders.js";

const app = express();
app.use(express.json());

function isGoodOrder(body) {
  return typeof body?.item === "string" && body.item !== "" && Number.isInteger(body.quantity) && body.quantity > 0;
}

app.get("/orders", (req, res) => {
  res.json(ordersOf(req.get("X-School")));
});

app.post("/orders", async (req, res) => {
  if (!isGoodOrder(req.body)) return res.status(400).json({ error: "An order needs an item and a quantity" });
  const { item, quantity } = req.body;
  const order = await saveOrder({ school: req.get("X-School"), item, quantity });
  res.status(201).json(order);
});

app.listen(process.env.PORT, () => console.log("The kit store is open"));
