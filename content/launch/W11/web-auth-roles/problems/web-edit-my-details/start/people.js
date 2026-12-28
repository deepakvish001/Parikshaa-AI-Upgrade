import { Router } from "express";
import { only } from "./only.js";
import { addPerson, changePerson } from "./store.js";
import { needPerson } from "./who.js";

export const people = Router();

const isText = (value) => typeof value === "string" && value !== "";

people.post("/people", async (req, res) => {
  const { password, ...fields } = req.body ?? {};
  if (![fields.flat, fields.name, fields.phone, password].every(isText)) {
    return res.status(400).json({ error: "Send flat, name, phone and password" });
  }
  const person = await addPerson({ role: "resident", approved: false, ...fields }, password);
  if (!person) return res.status(409).json({ error: "This flat has signed up already" });
  res.status(201).json(person);
});

people.patch("/me", needPerson, (req, res) => {
  res.json(changePerson(req.person.id, req.body));
});

people.put("/people/:id/role", needPerson, only("secretary"), (req, res) => {
  const person = changePerson(req.params.id, { role: req.body?.role });
  res.json(person);
});
