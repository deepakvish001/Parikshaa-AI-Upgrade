import { readFileSync } from "node:fs";
import express from "express";
import { changed, isPhone } from "./settings.js";

const people = JSON.parse(readFileSync("people.json", "utf8"));

const app = express();
app.use(express.json());

// Who asks? (How to log in safely is another chapter.)
app.use((req, res, next) => {
  req.person = people.find((person) => req.get("authorization") === `Bearer ${person.key}`);
  if (!req.person) return res.status(401).json({ error: "Please log in" });
  next();
});

app.get("/settings", (req, res) => res.json(req.person.settings));

app.patch("/settings", (req, res) => {
  const phone = req.body?.phone;
  if (phone !== undefined && (typeof phone !== "string" || !isPhone(phone))) {
    return res.status(400).json({ error: "This is not a phone number" });
  }
  const next = changed(req.person.settings, req.body);
  if (!next) return res.status(400).json({ error: "There is no such setting" });
  req.person.settings = next;
  res.json(next);
});

// Only for reception: everybody who comes today.
app.get("/desk/today", (req, res) => {
  if (!req.person.staff) return res.status(403).json({ error: "Only for reception" });
  res.json(["10:00 Asha", "10:20 Ravi"]);
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
