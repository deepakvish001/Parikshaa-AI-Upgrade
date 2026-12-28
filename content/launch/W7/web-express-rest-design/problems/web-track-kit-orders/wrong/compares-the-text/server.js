import express from "express";
import { ordersOf, saveOrder } from "./orders.js";

const app = express();
app.use(express.json());

function isGoodOrder(body) {
  return typeof body?.item === "string" && body.item !== "" && Number.isInteger(body.quantity) && body.quantity > 0;
}

// What was sent with each key of each school: { item, quantity, saving }.
// `saving` is the promise of the order, so it is there before the order is.
const sent = new Map();

app.get("/orders", (req, res) => {
  res.json(ordersOf(req.get("X-School")));
});

app.post("/orders", async (req, res) => {
  const school = req.get("X-School");
  const key = req.get("Idempotency-Key");
  if (!key) return res.status(400).json({ error: "Send an Idempotency-Key with the order" });
  if (!isGoodOrder(req.body)) return res.status(400).json({ error: "An order needs an item and a quantity" });

  const { item, quantity } = req.body;
  const place = JSON.stringify([school, key]);
  let first = sent.get(place);
  if (first === undefined) {
    // No await between looking and writing down: nobody can come in between.
    first = { text: JSON.stringify(req.body), saving: saveOrder({ school, item, quantity }) };
    sent.set(place, first);
    first.saving.catch(() => sent.delete(place)); // not saved, so the key is free again
  } else if (first.text !== JSON.stringify(req.body)) {
    return res.status(422).json({ error: "This key was used for another order" });
  }
  res.status(201).json(await first.saving);
});

app.listen(process.env.PORT, () => console.log("The kit store is open"));
