import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const athletes = [];

const Entry = z.object({
  name: z.string().min(1),
  age: z.coerce.number().int().min(8).max(18),
  category: z.enum(["run", "jump", "throw"]),
});

app.get("/athletes", (req, res) => {
  res.json(athletes);
});

app.post("/athletes", (req, res) => {
  const sent = Entry.safeParse(req.body);
  if (!sent.success) return res.status(400).json({ error: "An entry needs a name, an age from 8 to 18 and a category" });
  athletes.push(sent.data);
  res.status(201).json(sent.data);
});

app.listen(process.env.PORT, () => console.log("Entries are open"));
