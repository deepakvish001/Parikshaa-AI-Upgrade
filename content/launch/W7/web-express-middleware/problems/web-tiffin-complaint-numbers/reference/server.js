import { randomUUID } from "node:crypto";
import express from "express";
import { complaints, nextNumber } from "./register.js";

const app = express();

app.use((req, res, next) => {
  res.locals.requestId = randomUUID();
  res.set("X-Request-Id", res.locals.requestId);
  next();
});
app.use(express.json());

app.get("/complaints/:id", (req, res) => {
  const complaint = complaints.get(Number(req.params.id));
  if (!complaint) return res.status(404).json({ error: "No such complaint", requestId: res.locals.requestId });
  res.json(complaint);
});

app.post("/complaints", async (req, res) => {
  const about = req.body?.about;
  if (!about) return res.status(400).json({ error: "What went wrong?", requestId: res.locals.requestId });
  const id = await nextNumber();
  const complaint = { id, about, requestId: res.locals.requestId };
  complaints.set(id, complaint);
  res.status(201).json(complaint);
});

app.use((req, res) => {
  res.status(404).json({ error: "Nothing here", requestId: res.locals.requestId });
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
