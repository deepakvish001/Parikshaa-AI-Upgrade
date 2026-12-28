import express from "express";
import { database, rehearsal } from "./database.js";

const app = express();
app.use(rehearsal);

await database.connect();

app.get("/health", async (req, res) => {
  await database.ping();
  res.json({ status: "ok" });
});

app.get("/ready", (req, res) => {
  res.json({ ready: true });
});

app.get("/belts", async (req, res) => {
  try {
    res.json(await database.belts());
  } catch {
    res.status(503).json({ error: "Try again in a moment" });
  }
});

app.listen(process.env.PORT, () => console.log("The hub's server listens"));
