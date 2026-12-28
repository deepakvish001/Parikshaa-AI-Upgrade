import express from "express";
import { ObjectId } from "mongodb";

// `slips` is the collection. One document looks like this:
//
//   { _id: ObjectId("6a4b00000000000000000011"), title: "Learn the table of 17",
//     cls: "6C", dueOn: Date 2026-07-14T00:00:00.000Z, savedBy: "office-2" }

/** What a parent may see of a slip. */
const forParents = (slip) => ({
  id: slip._id,
  title: slip.title,
  cls: slip.cls,
  dueOn: slip.dueOn.toISOString().slice(0, 10),
});

export function slipRoutes(slips) {
  const routes = express.Router();

  routes.get("/slips", async (req, res) => {
    const all = await slips.find().toArray();
    res.json(all.map(forParents));
  });

  routes.get("/slips/:id", async (req, res) => {
    const { id } = req.params;
    if (!ObjectId.isValid(id)) return res.status(400).json({ error: "This is not the id of a slip" });

    const slip = await slips.findOne({ _id: new ObjectId(id) });
    if (!slip) return res.status(404).json({ error: "There is no such slip" });
    res.json(forParents(slip));
  });

  return routes;
}
