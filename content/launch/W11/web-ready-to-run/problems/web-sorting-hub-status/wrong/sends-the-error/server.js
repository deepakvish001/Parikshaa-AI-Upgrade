import express from "express";
import { database, rehearsal } from "./database.js";

const app = express();
app.use(rehearsal);

// Not awaited: the server answers from its first moment, with or without the database.
database.connect().then(() => console.log("The database is there"));

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/ready", async (req, res) => {
  try {
    await database.ping();
    res.json({ ready: true });
  } catch (error) {
    res.status(503).json({ ready: false, reason: error.message });
  }
});

app.get("/belts", async (req, res) => {
  try {
    res.json(await database.belts());
  } catch {
    res.status(503).json({ error: "Try again in a moment" });
  }
});

app.listen(process.env.PORT, () => console.log("The hub's server listens"));
