import express from "express";

export function createApp() {
  const app = express();
  const parcels = new Map();

  app.use(express.json());

  app.post("/parcels", (req, res) => {
    const { to, grams } = req.body;
    const id = `KLM-${parcels.size + 1}`;
    const parcel = { id, to, grams, status: "booked" };
    parcels.set(id, parcel);
    res.status(201).location(`/parcels/${id}`).json(parcel);
  });

  app.param("id", (req, res, next, id) => {
    req.parcel = parcels.get(id);
    if (req.parcel === undefined) return res.status(404).json({ error: "no such parcel" });
    next();
  });

  app.get("/parcels/:id", (req, res) => {
    res.json(req.parcel);
  });

  app.get("/parcels/:id/slip", (req, res) => {
    const { id, to } = req.parcel;
    res.type("text/plain").send(`${id} to ${to}`);
  });

  return app;
}
