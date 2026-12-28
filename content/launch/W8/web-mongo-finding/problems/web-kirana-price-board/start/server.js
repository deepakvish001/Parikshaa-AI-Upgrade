import express from "express";
import { MongoClient } from "mongodb";
import { boardPage } from "./board.js";

const client = new MongoClient(process.env.MONGO_URL);
const products = client.db().collection("products");
const app = express();

app.get("/board", async (req, res) => {
  const page = Number(req.query.page ?? 1);
  if (!Number.isInteger(page) || page < 1) return res.status(400).json({ error: "page must be 1 or more" });
  res.json(await boardPage(products, page));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT);
