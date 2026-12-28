import { Router } from "express";
import { add, all, findByPhone } from "../data/enquiries.js";
import { tidyPhone } from "../lib/phone.js";

export const enquiries = Router();

enquiries.get("/", async (req, res) => {
  res.json(await all());
});

enquiries.post("/", async (req, res) => {
  const { name, course } = req.body;
  if (!name?.trim() || !course) {
    return res.status(400).json({ error: "Name and course are needed" });
  }
  if (!req.body.mobile) {
    return res.status(400).json({ error: "Phone is needed" });
  }
  const phone = tidyPhone(req.body.mobile);
  if (await findByPhone(phone)) {
    return res.status(409).json({ error: "This phone number is already in our list" });
  }
  res.status(201).json(await add({ name: name.trim(), phone, course }));
});
