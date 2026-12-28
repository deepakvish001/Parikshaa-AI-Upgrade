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
  const { flat, name, phone, password } = req.body ?? {};
  const complete = [flat, name, phone, password].every(isText);
  if (!complete || !holdsOnly(["flat", "name", "phone", "password"], req.body)) {
    return res.status(400).json({ error: "Send flat, name, phone and password, and nothing else" });
  }
  // Role and approval are decided here, not by the sender.
  const person = await addPerson({ flat, name, phone, role: "resident", approved: false }, password);
  if (!person) return res.status(409).json({ error: "This flat has signed up already" });
  res.status(201).json(person);
});

people.patch("/me", needPerson, (req, res) => {
  const change = req.body ?? {};
  if ("role" in change) return res.status(400).json({ error: "Only the secretary changes a role" });
  if (!Object.values(change).every(isText)) return res.status(400).json({ error: "Send texts" });
  res.json(changePerson(req.person.id, change));
});

people.put("/people/:id/role", needPerson, only("secretary"), (req, res) => {
  const role = req.body?.role;
  if (!roles.includes(role)) return res.status(400).json({ error: `The role must be one of: ${roles.join(", ")}` });
  const person = changePerson(req.params.id, { role });
  if (!person) return res.status(404).json({ error: "No such person" });
  res.json(person);
});
