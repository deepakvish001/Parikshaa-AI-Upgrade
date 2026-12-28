import express from "express";
import { MongoClient } from "mongodb";
import { exceptBrands, ofBrands, otherPackets } from "./brands.js";

const client = new MongoClient(process.env.MONGO_URL);
const products = client.db().collection("products");
const app = express();

// "Tata,Amul" becomes ["Tata", "Amul"], and an empty text becomes [].
const toList = (text) => (text ? text.split(",") : []);

app.get("/brands", async (req, res) => {
  res.json(await ofBrands(products, toList(req.query.names)));
});

app.get("/except", async (req, res) => {
  res.json(await exceptBrands(products, toList(req.query.names)));
});

app.get("/others/:brand", async (req, res) => {
  res.json(await otherPackets(products, req.params.brand));
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT);
