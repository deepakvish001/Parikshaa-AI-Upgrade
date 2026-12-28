import express from "express";
import { appointments } from "./appointments.js";
import { loggedIn } from "./login.js";
import { WEB_APPS } from "./settings.js";

export const app = express();

// Before everything else: every answer needs these headers, and OPTIONS comes without a token.
app.use((req, res, next) => {
  const origin = req.get("Origin");
  const known = WEB_APPS.includes(origin);
  res.vary("Origin");
  if (known) {
    res.set("Access-Control-Allow-Origin", origin);
    res.set("Access-Control-Expose-Headers", "X-Total-Count, Location");
  }
  if (req.method !== "OPTIONS") return next();
  if (known) {
    res.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
    res.set("Access-Control-Allow-Headers", "authorization, content-type");
    res.set("Access-Control-Max-Age", "600");
  }
  res.status(204).end();
});

app.use(express.json());
app.use(loggedIn);
app.use("/appointments", appointments);

app.use((req, res) => res.status(404).json({ error: "No such address" }));

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});
