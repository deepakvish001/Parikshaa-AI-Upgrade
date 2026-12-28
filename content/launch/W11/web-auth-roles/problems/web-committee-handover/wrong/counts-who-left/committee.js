import { Router } from "express";
import { whoIs } from "./login.js";
import { allPeople, changePerson } from "./people.js";

export const committee = Router();

const isAdmin = (person) => person.role === "admin" && person.state === "member";
const refuse = (res, status, error) => res.status(status).json({ error });

// One request at a time, from its first question to its answer. The next one waits, even if this one fails.
let last = Promise.resolve();
const inTurn = (route) => (req, res) => {
  const mine = last.then(() => route(req, res));
  last = mine.catch(() => {});
  return mine;
};

/** The one way to change a person. It counts the other admins first. */
async function change(res, id, fields) {
  const people = await allPeople();
  const person = people.find((one) => one.id === id && one.state !== "left");
  if (!person) return refuse(res, 404, "No such person");
  const others = people.filter((one) => one.role === "admin" && one.id !== id);
  Object.assign(person, fields);
  if (others.length === 0 && !isAdmin(person)) return refuse(res, 409, "The society needs at least one admin");
  const changed = await changePerson(id, fields);
  if (fields.state === "left") return res.sendStatus(204);
  res.json(changed);
}

const asAdmin = (route) => inTurn(async (req, res) => {
  const me = await whoIs(req);
  if (!me) return refuse(res, 401, "Please log in");
  if (!isAdmin(me)) return refuse(res, 403, "Only an admin may do this");
  return route(req, res);
});

committee.put("/people/:id/role", asAdmin((req, res) => {
  const role = req.body?.role;
  if (role !== "admin" && role !== "resident") return refuse(res, 400, "The role is admin or resident");
  return change(res, req.params.id, { role });
}));

committee.delete("/people/:id", asAdmin((req, res) => change(res, req.params.id, { state: "left" })));

committee.delete("/me", inTurn(async (req, res) => {
  const me = await whoIs(req);
  if (!me) return refuse(res, 401, "Please log in");
  return change(res, me.id, { state: "left" });
}));
