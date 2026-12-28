import { randomUUID } from "node:crypto";
import express from "express";
import { complaints, nextNumber } from "./register.js";

const app = express();

app.use((req, res, next) => {
  const requestId = randomUUID();
  res.set("X-Request-Id", requestId);
  const json = res.json.bind(res);
  res.json = (body) => json({ ...body, requestId });
  next();
});
app.use(express.json());

app.get("/complaints/:id", (req, res) => {
  const complaint = complaints.get(Number(req.params.id));
  if (!complaint) return res.status(404).json({ error: "No such complaint" });
  res.json(complaint);
});

app.post("/complaints", async (req, res) => {
  const about = req.body?.about;
  if (!about) return res.status(400).json({ error: "What went wrong?" });
  const id = await nextNumber();
  const complaint = { id, about };
  complaints.set(id, complaint);
  res.status(201).json(complaint);
});

app.use((req, res) => {
  res.status(404).json({ error: "Nothing here" });
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
