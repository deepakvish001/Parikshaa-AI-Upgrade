import express from "express";
import { addPickup, findPickup } from "./book.js";

const production = process.env.NODE_ENV === "production";
const behindGateway = process.env.BEHIND_GATEWAY === "true";

const app = express();
// One hop: only the last address in X-Forwarded-For was written by the gateway.
if (behindGateway) app.set("trust proxy", 1);
app.use(express.json());

app.post("/pickups", (req, res) => {
  const street = req.body?.street;
  if (typeof street !== "string" || street.trim() === "") return res.status(400).json({ error: "Which street?" });

  const pickup = addPickup({ street, address: req.ip });
  if (pickup === null) return res.status(429).json({ error: "Two pickups from you are waiting already" });

  res.cookie("pickup", pickup.id, { httpOnly: true, sameSite: "lax", secure: production });
  res.status(201).json({
    id: pickup.id,
    address: pickup.address,
    link: `${req.protocol}://${req.host}/pickups/${pickup.id}`,
  });
});

app.get("/pickups/:id", (req, res) => {
  const pickup = findPickup(req.params.id);
  if (pickup === undefined) return res.status(404).json({ error: "No such pickup" });
  res.json({ street: pickup.street });
});

app.use((error, req, res, next) => {
  const status = error.status ?? 500;
  if (status >= 500) console.error(error);
  res.status(status).json({ error: production && status >= 500 ? "Something went wrong" : error.message });
});

app.listen(process.env.PORT);
