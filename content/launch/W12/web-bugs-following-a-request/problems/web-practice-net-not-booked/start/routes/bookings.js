import { Router } from "express";
import { add, all, remove } from "../data/bookings.js";

const NETS = [1, 2, 3];
const HOURS = ["06:00", "07:00", "16:00", "17:00", "18:00"];

export const bookings = Router();

bookings.get("/", async (req, res) => {
  res.json(await all());
});

bookings.post("/", async (req, res) => {
  const { net, hour, name } = req.body ?? {};
  if (!NETS.includes(net) || !HOURS.includes(hour) || !name?.trim()) {
    return res.status(400).json({ error: "Net, hour and name are needed" });
  }
  const list = await all();
  if (list.some((booking) => booking.net === net && booking.hour === hour)) {
    return res.status(409).json({ error: `Net ${net} is taken at ${hour}` });
  }
  res.status(201).json(await add({ net, hour, name: name.trim() }));
});

bookings.delete("/:id", async (req, res) => {
  const found = await remove(Number(req.params.id));
  if (!found) return res.status(404).json({ error: "No such booking" });
  res.json(found);
});
