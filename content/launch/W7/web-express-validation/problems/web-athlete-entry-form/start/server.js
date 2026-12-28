import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const athletes = [];

const Entry = z.object({
  name: z.string(),
  age: z.number(),
  category: z.string(),
});

app.get("/athletes", (req, res) => {
  res.json(athletes);
});

app.post("/athletes", (req, res) => {
  const entry = Entry.parse(req.body);
  athletes.push(entry);
  res.status(201).json(entry);
});

app.listen(process.env.PORT, () => console.log("Entries are open"));
