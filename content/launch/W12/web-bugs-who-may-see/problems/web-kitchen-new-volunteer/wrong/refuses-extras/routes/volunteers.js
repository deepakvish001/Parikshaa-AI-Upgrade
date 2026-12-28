import { Router } from "express";
import { signedIn, storekeeperOnly } from "../sessions.js";
import { addVolunteer, allVolunteers, findByPhone, findVolunteer, problemWith, roles, shown } from "../volunteers.js";

export const volunteers = Router();

volunteers.get("/", signedIn, (req, res) => {
  res.json(allVolunteers().map(shown));
});

volunteers.post("/", (req, res) => {
  const extra = Object.keys(req.body ?? {}).find((key) => !["name", "phone", "days", "password"].includes(key));
  if (extra) return res.status(400).json({ error: `You cannot send ${extra}` });
  const { name, phone, days, password } = req.body ?? {};
  const details = { name, phone, days, password };
  const problem = problemWith(details);
  if (problem) return res.status(400).json({ error: problem });
  if (typeof details.password !== "string" || details.password.length < 8) {
    return res.status(400).json({ error: "A password has 8 letters or more" });
  }
  if (findByPhone(details.phone)) return res.status(409).json({ error: "This phone number is taken" });
  res.status(201).json(shown(addVolunteer(details)));
});

volunteers.put("/:id/role", signedIn, storekeeperOnly, (req, res) => {
  const volunteer = findVolunteer(Number(req.params.id));
  if (!volunteer) return res.status(404).json({ error: "No such volunteer" });
  if (!roles.includes(req.body?.role)) return res.status(400).json({ error: "No such role" });
  volunteer.role = req.body.role;
  res.json(shown(volunteer));
});
