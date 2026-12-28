import express from "express";
import { MongoClient } from "mongodb";
import { recount, sell } from "./stock.js";

const client = new MongoClient(process.env.MONGO_URL);
const products = client.db().collection("products");

const app = express();
app.use(express.json());

app.get("/products/:id", async (req, res) => {
  const product = await products.findOne({ _id: req.params.id });
  if (product === null) return res.status(404).json({ error: "No such item" });
  res.json(product);
});

app.post("/products/:id/sell", async (req, res) => {
  const { n } = req.body;
  if (!Number.isInteger(n) || n < 1) return res.status(400).json({ error: "How many packets?" });
  const result = await sell(products, req.params.id, n);
  if (result === null) return res.status(404).json({ error: "No such item" });
  if (!result.sold) return res.status(409).json({ error: "Too few left", left: result.left });
  res.json({ name: result.name, left: result.left });
});

app.post("/products/:id/recount", async (req, res) => {
  const { stock } = req.body;
  if (!Number.isInteger(stock) || stock < 0) return res.status(400).json({ error: "How many are there?" });
  const result = await recount(products, req.params.id, stock);
  if (result === null) return res.status(404).json({ error: "No such item" });
  res.json(result);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT, () => console.log("The shop is open"));
