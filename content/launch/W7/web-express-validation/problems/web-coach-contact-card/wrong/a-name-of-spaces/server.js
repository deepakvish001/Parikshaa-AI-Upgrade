import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const coaches = [];

const text = z.string().trim();

const Card = z.object({
  name: z.string().min(1).trim(),
  email: text.toLowerCase().pipe(z.email()),
  sport: text.toLowerCase().pipe(z.enum(["athletics", "kabaddi", "kho-kho"])),
  phone: z.string().regex(/^[0-9]{10}$/).optional(),
  assistant: text.min(1).nullable(),
  language: z.enum(["hi", "en"]).default("hi"),
});

app.get("/coaches", (req, res) => {
  res.json(coaches);
});

app.post("/coaches", (req, res) => {
  const sent = Card.safeParse(req.body);
  if (!sent.success) return res.status(400).json({ error: "The card is not filled in rightly" });
  const card = sent.data;
  if (coaches.some((c) => c.email === card.email)) {
    return res.status(409).json({ error: "This email has a card already" });
  }
  coaches.push(card);
  res.status(201).json(card);
});

app.listen(process.env.PORT, () => console.log("Cards are welcome"));
