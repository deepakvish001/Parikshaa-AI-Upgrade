import express from "express";

// `students` is the collection. One document looks like this:
//
//   { _id: 512, name: "Meher Irani", cls: "7A", phone: "90000 11512",
//     stop: "Clock Tower", house: "Ganga", feesPaid: false, role: "student" }

const card = ({ _id, name, cls, phone, stop, house }) => ({ id: _id, name, cls, phone, stop, house });
const nobody = (res) => res.status(404).json({ error: "There is no such student" });

export function studentRoutes(students) {
  const routes = express.Router();

  routes.get("/students", async (req, res) => {
    const all = await students.find().toArray();
    res.json(all.map(card));
  });

  routes.get("/students/:id", async (req, res) => {
    const student = await students.findOne({ _id: Number(req.params.id) });
    if (!student) return nobody(res);
    res.json(card(student));
  });

  routes.patch("/students/:id", async (req, res) => {
    const student = await students.findOneAndUpdate(
      { _id: Number(req.params.id) },
      { $set: req.body },
      { returnDocument: "after" },
    );
    if (!student) return nobody(res);
    res.json(card(student));
  });

  routes.delete("/students/:id", async (req, res) => {
    const { deletedCount } = await students.deleteOne({ _id: Number(req.params.id) });
    if (deletedCount === 0) return nobody(res);
    res.status(204).end();
  });

  return routes;
}
