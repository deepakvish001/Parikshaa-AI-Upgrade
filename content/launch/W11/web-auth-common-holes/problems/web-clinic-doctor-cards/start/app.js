import express from "express";
import { allDoctors, book, doctorById, doctorByKey } from "./store.js";

export const app = express();
app.use(express.json());

app.get("/doctors", async (req, res) => {
  res.json(await allDoctors());
});

app.get("/doctors/:id", async (req, res) => {
  res.json(await doctorById(req.params.id));
});

app.post("/doctors/:id/bookings", async (req, res) => {
  const doctor = await doctorById(req.params.id);
  await book(doctor.id, req.body?.slot);
  res.status(201).json({ slot: req.body.slot, doctor });
});

// The doctor's own page, opened with the key of the desk: "Authorization: Bearer <key>"
app.get("/me", async (req, res) => {
  const key = req.get("authorization")?.replace("Bearer ", "");
  res.json(await doctorByKey(key));
});

app.use((err, req, res, next) => {
  res.status(err.status ?? 500).json({ error: err.message, stack: err.stack });
});
