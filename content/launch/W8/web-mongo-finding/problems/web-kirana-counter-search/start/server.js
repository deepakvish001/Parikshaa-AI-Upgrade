import express from "express";
import { MongoClient } from "mongodb";
import { suggest } from "./suggest.js";

const client = new MongoClient(process.env.MONGO_URL);
const products = client.db().collection("products");
const app = express();

app.get("/suggest", async (req, res) => {
  res.json(await suggest(products, String(req.query.q ?? "")));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT);
