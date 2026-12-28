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

app.get("/teams", (req, res) => {
  res.json(all());
});

app.post("/teams", (req, res) => {
  const sent = Slip.safeParse(req.body);
  if (!sent.success) {
    return res.status(400).json({ error: sent.error.issues[0].message });
  }
  res.status(201).json(add(sent.data));
});

app.listen(process.env.PORT, () => console.log("Slips are welcome"));
