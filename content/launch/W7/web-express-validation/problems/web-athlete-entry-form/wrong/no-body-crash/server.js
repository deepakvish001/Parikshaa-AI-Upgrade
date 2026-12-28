import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const athletes = [];

const CATEGORIES = ["run", "jump", "throw"];

app.get("/athletes", (req, res) => {
  res.json(athletes);
});

app.post("/athletes", (req, res) => {
  const { name, age, category } = req.body;
  if (typeof name !== "string" || name === "") return res.status(400).json({ error: "The name is missing" });
  if (!Number.isInteger(age) || age < 8 || age > 18) return res.status(400).json({ error: "The age must be from 8 to 18" });
  if (!CATEGORIES.includes(category)) return res.status(400).json({ error: "No such category" });
  const athlete = { name, age, category };
  athletes.push(athlete);
  res.status(201).json(athlete);
});

app.listen(process.env.PORT, () => console.log("Entries are open"));
