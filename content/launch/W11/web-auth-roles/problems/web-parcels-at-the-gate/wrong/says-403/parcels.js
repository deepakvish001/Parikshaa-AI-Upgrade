import { Router } from "express";
import { allParcels, findParcel, markCollected } from "./store.js";

export const parcels = Router();

parcels.get("/", (req, res) => {
  const mine = allParcels().filter((parcel) => parcel.flat === req.person.flat);
  res.json({ count: mine.length, parcels: mine });
});

parcels.get("/:id", (req, res) => {
  const parcel = findParcel(req.params.id);
  if (!parcel) return res.status(404).json({ error: "No such parcel" });
  if (parcel.flat !== req.person.flat) return res.status(403).json({ error: "This parcel is not yours" });
  res.json(parcel);
});

parcels.post("/:id/collect", (req, res) => {
  const parcel = findParcel(req.params.id);
  if (!parcel) return res.status(404).json({ error: "No such parcel" });
  if (parcel.flat !== req.person.flat) return res.status(403).json({ error: "This parcel is not yours" });
  if (parcel.collected) return res.status(409).json({ error: "This parcel was collected already" });
  markCollected(parcel);
  res.json(parcel);
});
