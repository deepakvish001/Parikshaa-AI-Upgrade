import express from "express";
import { MongoClient } from "mongodb";
import { centreAnimals } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const pours = client.db().collection("pours");
const app = express();

app.get("/reports/animals", async (req, res) => {
  res.json(await pours.aggregate(centreAnimals()).toArray());
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
