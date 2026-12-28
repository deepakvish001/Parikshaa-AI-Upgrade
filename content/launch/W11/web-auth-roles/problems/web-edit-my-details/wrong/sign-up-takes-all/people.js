import { Router } from "express";
import { only } from "./only.js";
import { addPerson, changePerson, roles } from "./store.js";
import { needPerson } from "./who.js";

export const people = Router();

const isText = (value) => typeof value === "string" && value !== "";

/** Does the body hold these fields alone, and in each a text that is not empty? */
const holdsOnly = (fields, body = {}) =>
  Object.entries(body).every(([field, value]) => fields.includes(field) && isText(value));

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
  if (!holdsOnly(["name", "phone"], req.body)) {
    return res.status(400).json({ error: "Only name and phone can be changed here" });
  }
  res.json(changePerson(req.person.id, req.body));
});

people.put("/people/:id/role", needPerson, only("secretary"), (req, res) => {
  const role = req.body?.role;
  if (!roles.includes(role)) return res.status(400).json({ error: `The role must be one of: ${roles.join(", ")}` });
  const person = changePerson(req.params.id, { role });
  if (!person) return res.status(404).json({ error: "No such person" });
  res.json(person);
});
