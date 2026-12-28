import express from "express";
import { MongoClient } from "mongodb";
import { changePrice, setOffer } from "./prices.js";

const client = new MongoClient(process.env.MONGO_URL);
const products = client.db().collection("products");

const app = express();
app.use(express.json());

app.get("/products/:id", async (req, res) => {
  const product = await products.findOne({ _id: req.params.id });
  if (product === null) return res.status(404).json({ error: "No such item" });
  res.json(product);
});

app.patch("/products/:id", async (req, res) => {
  const result = await changePrice(products, req.params.id, req.body.price);
  if (result === null) return res.status(404).json({ error: "No such item" });
  res.json(result);
});

app.put("/products/:id/offer", async (req, res) => {
  const result = await setOffer(products, req.params.id, req.body.offer);
  if (result === null) return res.status(404).json({ error: "No such item" });
  res.json(result);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT, () => console.log("The shop is open"));
