import express from "express";
import { MongoClient } from "mongodb";
import { addSale } from "./tally.js";

const client = new MongoClient(process.env.MONGO_URL);
const tallies = client.db().collection("tallies");

const app = express();
app.use(express.json());

app.post("/sales", async (req, res) => {
  const { day, paise, by } = req.body;
  res.json(await addSale(tallies, { day, paise, by }));
});

app.get("/tallies/:day", async (req, res) => {
  const tally = await tallies.findOne({ _id: req.params.day });
  if (tally === null) return res.status(404).json({ error: "No sale on this day" });
  res.json(tally);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something broke" });
});

app.listen(process.env.PORT, () => console.log("The shop is open"));
