import { Router } from "express";
import { allParcels, findParcel, markCollected } from "./store.js";

export const parcels = Router();

parcels.get("/", (req, res) => {
  const list = allParcels();
  res.json({ count: list.length, parcels: list });
});

parcels.get("/:id", (req, res) => {
  const parcel = findParcel(req.params.id);
  if (!parcel) return res.status(404).json({ error: "No such parcel" });
  res.json(parcel);
});

parcels.post("/:id/collect", (req, res) => {
  const parcel = findParcel(req.params.id);
  if (!parcel) return res.status(404).json({ error: "No such parcel" });
  if (parcel.collected) return res.status(409).json({ error: "This parcel was collected already" });
  markCollected(parcel);
  res.json(parcel);
});
