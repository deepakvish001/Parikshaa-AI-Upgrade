import express from "express";

// `slips` is the collection. One document looks like this:
//
//   { _id: ObjectId("6a4b00000000000000000011"), title: "Learn the table of 17",
//     cls: "6C", dueOn: Date 2026-07-14T00:00:00.000Z, savedBy: "office-2" }

export function slipRoutes(slips) {
  const routes = express.Router();

  routes.get("/slips", async (req, res) => {
    const all = await slips.find().toArray();
    res.json(all);
  });

  routes.get("/slips/:id", async (req, res) => {
    const slip = await slips.findOne({ _id: req.params.id });
    res.json(slip);
  });

  return routes;
}
