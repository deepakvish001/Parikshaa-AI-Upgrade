import express from "express";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL);
await client.connect();
const leaves = client.db().collection("leaves");

const app = express();
app.use(express.json());

app.get("/leaves", async (req, res) => {
  res.json({ items: [], next: null });
});

app.listen(process.env.PORT, () => console.log("The leave desk is open"));
