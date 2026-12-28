import { Router } from "express";
import { whoIs } from "./login.js";
import { changePerson, findPerson } from "./people.js";

export const committee = Router();

async function needAdmin(req, res, next) {
  const me = await whoIs(req);
  if (!me) return res.status(401).json({ error: "Please log in" });
  if (me.role !== "admin") return res.status(403).json({ error: "Only an admin may do this" });
  next();
}

committee.put("/people/:id/role", needAdmin, async (req, res) => {
  const role = req.body?.role;
  if (role !== "admin" && role !== "resident") return res.status(400).json({ error: "The role is admin or resident" });
  if (!(await findPerson(req.params.id))) return res.status(404).json({ error: "No such person" });
  res.json(await changePerson(req.params.id, { role }));
});

committee.delete("/people/:id", needAdmin, async (req, res) => {
  if (!(await findPerson(req.params.id))) return res.status(404).json({ error: "No such person" });
  await changePerson(req.params.id, { state: "left" });
  res.sendStatus(204);
});

committee.delete("/me", async (req, res) => {
  const me = await whoIs(req);
  if (!me) return res.status(401).json({ error: "Please log in" });
  await changePerson(me.id, { state: "left" });
  res.sendStatus(204);
});
