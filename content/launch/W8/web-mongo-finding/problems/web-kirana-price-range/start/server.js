import express from "express";
import { MongoClient } from "mongodb";
import { between, inCategory, under } from "./prices.js";

const client = new MongoClient(process.env.MONGO_URL);
const products = client.db().collection("products");
const app = express();

app.get("/category/:name", async (req, res) => {
  res.json(await inCategory(products, req.params.name));
});

app.get("/between", async (req, res) => {
  res.json(await between(products, req.query.from, req.query.to));
});

app.get("/under/:limit", async (req, res) => {
  res.json(await under(products, req.params.limit));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT);
