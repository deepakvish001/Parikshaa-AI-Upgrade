import express from "express";

// `students` is the collection. One document looks like this:
//
//   { _id: 512, name: "Meher Irani", cls: "7A", phone: "90000 11512",
//     stop: "Clock Tower", house: "Ganga", feesPaid: false, role: "student" }

const card = ({ _id, name, cls, phone, stop, house }) => ({ id: _id, name, cls, phone, stop, house });
const nobody = (res) => res.status(404).json({ error: "There is no such student" });

/** Finds a student who is still at the school. */
const here = (id) => ({ _id: Number(id), leftOn: { $exists: false } });

const MAY_CHANGE = ["phone", "stop", "house"];

export function studentRoutes(students) {
  const routes = express.Router();

  routes.get("/students", async (req, res) => {
    const all = await students.find({ leftOn: { $exists: false } }).toArray();
    res.json(all.map(card));
  });

  routes.get("/students/:id", async (req, res) => {
    const student = await students.findOne(here(req.params.id));
    if (!student) return nobody(res);
    res.json(card(student));
  });

  routes.patch("/students/:id", async (req, res) => {
    const changes = {};
    for (const field of MAY_CHANGE) {
      const value = req.body?.[field];
      if (value === undefined) continue;
      if (typeof value !== "string" || value === "") {
        return res.status(400).json({ error: `${field} must be text` });
      }
      changes[field] = value;
    }
    if (Object.keys(changes).length === 0) {
      return res.status(400).json({ error: `Send one of: ${MAY_CHANGE.join(", ")}` });
    }

    const student = await students.findOneAndUpdate(
      { _id: Number(req.params.id) },
      { $set: changes },
      { returnDocument: "after" },
    );
    if (!student) return nobody(res);
    res.json(card(student));
  });

  routes.delete("/students/:id", async (req, res) => {
    const { matchedCount } = await students.updateOne(here(req.params.id), { $set: { leftOn: new Date() } });
    if (matchedCount === 0) return nobody(res);
    res.status(204).end();
  });

  return routes;
}
