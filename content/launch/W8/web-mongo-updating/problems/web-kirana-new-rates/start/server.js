import express from "express";
import { MongoClient } from "mongodb";
import { setRates } from "./rates.js";

const client = new MongoClient(process.env.MONGO_URL);
const products = client.db().collection("products");

const app = express();
app.use(express.json());

app.get("/products/:id", async (req, res) => {
  const product = await products.findOne({ _id: req.params.id });
  if (product === null) return res.status(404).json({ error: "No such item" });
  res.json(product);
});

app.post("/rates", async (req, res) => {
  const { category } = req.body;
  if (typeof category !== "string") return res.status(400).json({ error: "Which category?" });
  res.json(await setRates(products, category));
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT, () => console.log("The shop is open"));
