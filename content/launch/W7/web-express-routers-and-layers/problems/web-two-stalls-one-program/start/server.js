import express from "express";
import { readFileSync } from "node:fs";
import { makeStall } from "./stall.js";

// Ravi and Meena begin with the same books: one list, handed to both.
const box = JSON.parse(readFileSync("box.json", "utf8"));
const notices = [];
let day = "2026-03-08";

const today = () => day;
const tell = (line) => notices.push(line);

const app = express();
app.use("/ravi", makeStall({ name: "Ravi Book Corner", books: box, today, tell }));
app.use("/meena", makeStall({ name: "Meena Old Books", books: box, today, tell }));

// These show what the stalls were handed, and what they did with it.
app.get("/box", (req, res) => res.json(box));
app.get("/notices", (req, res) => res.json(notices));
app.post("/next-sunday", (req, res) => {
  day = "2026-03-15";
  res.json({ day });
});

app.listen(process.env.PORT, () => console.log("Two stalls are open"));
