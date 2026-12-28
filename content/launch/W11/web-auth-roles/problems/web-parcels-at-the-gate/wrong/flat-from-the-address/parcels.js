import { Router } from "express";
import { allParcels, findParcel, markCollected } from "./store.js";

export const parcels = Router();

// The parcel in the address, but only if it is for the flat of the person who asks.
function findMine(req) {
  const parcel = findParcel(req.params.id);
  return parcel?.flat === req.person.flat ? parcel : undefined;
}

parcels.get("/", (req, res) => {
  const flat = req.query.flat ?? req.person.flat;
  const mine = allParcels().filter((parcel) => parcel.flat === flat);
  res.json({ count: mine.length, parcels: mine });
});

parcels.get("/:id", (req, res) => {
  const parcel = findMine(req);
  if (!parcel) return res.status(404).json({ error: "No such parcel" });
  res.json(parcel);
});

parcels.post("/:id/collect", (req, res) => {
  const parcel = findMine(req);
  if (!parcel) return res.status(404).json({ error: "No such parcel" });
  if (parcel.collected) return res.status(409).json({ error: "This parcel was collected already" });
  markCollected(parcel);
  res.json(parcel);
});
