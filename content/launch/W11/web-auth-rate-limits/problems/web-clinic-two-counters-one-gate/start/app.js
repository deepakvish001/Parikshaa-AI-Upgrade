import express from "express";
import { RULES } from "./rules.js";

const PEOPLE = new Map([
  ["Key asha-of-shivaji-nagar", "asha"],
  ["Key bilal-of-canal-road", "bilal"],
]);

function signedIn(req, res, next) {
  if (req.person === undefined) return res.status(401).json({ error: "Please sign in" });
  next();
}

/** One server of the clinic. `gate(rule)` gives the middleware that stands before a route. */
export function createApp(gate) {
  const app = express();
  app.use(express.json());
  app.use((req, res, next) => {
    req.person = PEOPLE.get(req.get("authorization")); // undefined: not signed in
    next();
  });

  app.post("/login", gate(RULES.login), (req, res) => {
    const right = req.body?.email === "asha@mail.example" && req.body.password === "tulsi by the window";
    if (!right) return res.status(401).json({ error: "Wrong email or password" });
    res.json({ name: "Asha" });
  });
  app.get("/slots", gate(RULES.slots), (req, res) => res.json(["09:30", "11:00", "17:15"]));
  app.post("/bookings", signedIn, gate(RULES.bookings), (req, res) => {
    res.status(201).json({ person: req.person, time: req.body?.time ?? null });
  });
  return app;
}
