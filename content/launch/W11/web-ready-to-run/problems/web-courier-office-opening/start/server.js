import express from "express";
import { radio } from "./radio.js";
import { openStore } from "./store.js";

const port = Number(process.env.PORT) || 3000;
const store = openStore(process.env.STORE_URL);
await store.connect();

const app = express();

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.get("/ready", (req, res) => {
  res.json({ ready: true });
});

app.get("/parcels", async (req, res) => {
  try {
    res.json(await store.find(req.query.phone));
  } catch {
    res.status(503).json({ error: "Try again in a moment" });
  }
});

app.post("/vans/:van/call", (req, res) => {
  radio.call(req.params.van);
  res.status(202).json({ called: req.params.van });
});

app.use((req, res) => {
  res.status(404).json({ error: "No such address" });
});

app.listen(port, () => console.log(`Listening on ${port}`));
