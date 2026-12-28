import { Router } from "express";

const list = [
  { id: 1, patient: "Kavita Joshi", at: "2027-01-12T10:20" },
  { id: 2, patient: "Ramesh Yadav", at: "2027-01-12T11:40" },
  { id: 3, patient: "Farah Khan", at: "2027-01-13T17:00" },
];
let lastId = 3;

export const appointments = Router();

appointments.param("id", (req, res, next, id) => {
  req.found = list.find((a) => String(a.id) === id);
  if (!req.found) return res.status(404).json({ error: "No such appointment" });
  next();
});

// The first two only; X-Total-Count says how many there are in all.
appointments.get("/", (req, res) => {
  res.set("X-Total-Count", String(list.length)).json(list.slice(0, 2));
});

appointments.post("/", (req, res) => {
  const { patient, at } = req.body ?? {};
  if (!patient || !at) return res.status(400).json({ error: "Who, and when?" });
  const made = { id: ++lastId, patient, at };
  list.push(made);
  res.status(201).location(`/appointments/${made.id}`).json(made);
});

appointments.get("/:id", (req, res) => res.json(req.found));

appointments.put("/:id", (req, res) => {
  if (!req.body?.at) return res.status(400).json({ error: "When?" });
  req.found.at = req.body.at;
  res.json(req.found);
});

appointments.delete("/:id", (req, res) => {
  list.splice(list.indexOf(req.found), 1);
  res.status(204).end();
});
