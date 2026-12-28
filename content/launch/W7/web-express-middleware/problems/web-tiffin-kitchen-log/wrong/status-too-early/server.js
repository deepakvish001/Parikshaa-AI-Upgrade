import express from "express";
import { now } from "./clock.js";
import { addPot, allPots, findPot } from "./kitchen.js";

const app = express();

app.use((req, res, next) => {
  const start = now();
  const status = res.statusCode;
  res.on("finish", () => {
    console.log(`${req.method} ${req.originalUrl} ${status} ${now() - start}ms`);
  });
  next();
});

app.use(express.json());

// The old app is gone. Everything below /old gets the same answer.
app.use("/old", (req, res) => {
  res.status(410).json({ error: "Please use the new app" });
});

app.get("/pots", async (req, res) => {
  res.json(await allPots());
});

app.get("/pots/:id", async (req, res) => {
  const pot = await findPot(req.params.id);
  if (!pot) return res.status(404).json({ error: "No such pot" });
  res.json(pot);
});

app.post("/pots", async (req, res) => {
  const { dish, litres } = req.body ?? {};
  if (!dish || !(litres > 0)) return res.status(400).json({ error: "A pot needs a dish and litres" });
  res.status(201).json(await addPot(dish, litres));
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
