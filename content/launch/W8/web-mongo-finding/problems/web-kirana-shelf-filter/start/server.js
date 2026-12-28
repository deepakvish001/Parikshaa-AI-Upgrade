import express from "express";
import { MongoClient } from "mongodb";
import { makeFilter } from "./filter.js";

const client = new MongoClient(process.env.MONGO_URL);
const products = client.db().collection("products");
const app = express();

app.get("/products", async (req, res) => {
  const filter = makeFilter(req.query);
  if (filter === null) return res.status(400).json({ error: "This question makes no sense" });
  res.json(await products.find(filter).toArray());
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT);
