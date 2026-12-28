import express from "express";
import { MongoClient } from "mongodb";
import { slipPage } from "./reports.js";

const client = new MongoClient(process.env.MONGO_URL);
const envelopes = client.db().collection("envelopes");
const app = express();

// GET /tankers/MH09-21/slips?page=1&size=2
app.get("/tankers/:tanker/slips", async (req, res) => {
  const page = Number(req.query.page);
  const size = Number(req.query.size);
  if (!Number.isInteger(page) || page < 1 || !Number.isInteger(size) || size < 1 || size > 50) {
    return res.status(400).json({ error: "page must be a whole number from 1, size from 1 to 50" });
  }
  res.json(await slipPage(envelopes, { tanker: req.params.tanker, page, size }));
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message });
});

app.listen(process.env.PORT);
