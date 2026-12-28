import express from "express";
import { z } from "zod";
import { add, all } from "./register.js";

const app = express();
app.use(express.json());

const Slip = z.object({
  school: z.string().min(3),
  code: z.string().length(4).regex(/^[A-Z]+$/),
  players: z.number().int().min(5).max(15),
  captain: z.string().min(1),
});

const TEXTS = {
  school: "The school's name needs at least 3 letters",
  code: "The code is 4 capital letters, as in RAIP",
  players: "A team has 5 to 15 players, a whole number",
  captain: "Who is the captain?",
};

app.get("/teams", (req, res) => {
  res.json(all());
});

app.post("/teams", (req, res) => {
  const sent = Slip.safeParse(req.body ?? {});
  if (!sent.success) {
    const fields = {};
    for (const [name, texts] of Object.entries(z.flattenError(sent.error).fieldErrors)) {
      fields[name] = texts.length === 1 ? texts[0] : texts;
    }
    return res.status(400).json({ error: "Please mend the slip", fields });
  }
  res.status(201).json(add(sent.data));
});

app.listen(process.env.PORT, () => console.log("Slips are welcome"));
