import express from "express";
import { database, rehearsal } from "./database.js";

const app = express();
app.use(rehearsal);

// Not awaited: the server answers from its first moment, with or without the database.
let ready = false;
database.connect().then(() => {
  ready = true;
  console.log("The database is there");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/ready", (req, res) => {
  res.status(ready ? 200 : 503).json({ ready });
});

app.get("/belts", async (req, res) => {
  try {
    res.json(await database.belts());
  } catch {
    res.status(503).json({ error: "Try again in a moment" });
  }
});

app.listen(process.env.PORT, () => console.log("The hub's server listens"));
