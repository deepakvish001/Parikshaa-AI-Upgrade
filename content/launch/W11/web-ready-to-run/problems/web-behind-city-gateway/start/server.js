import express from "express";
import { addPickup, findPickup } from "./book.js";

const app = express();
app.use(express.json());

app.post("/pickups", (req, res) => {
  const street = req.body?.street;
  if (typeof street !== "string" || street.trim() === "") return res.status(400).json({ error: "Which street?" });

  const pickup = addPickup({ street, address: req.ip });
  if (pickup === null) return res.status(429).json({ error: "Two pickups from you are waiting already" });

  res.cookie("pickup", pickup.id, { httpOnly: true, sameSite: "lax" });
  res.status(201).json({
    id: pickup.id,
    address: pickup.address,
    link: `http://${req.get("host")}/pickups/${pickup.id}`,
  });
});

app.get("/pickups/:id", (req, res) => {
  const pickup = findPickup(req.params.id);
  if (pickup === undefined) return res.status(404).json({ error: "No such pickup" });
  res.json({ street: pickup.street });
});

app.use((error, req, res, next) => {
  res.status(error.status ?? 500).json({ error: error.message });
});

app.listen(process.env.PORT);
