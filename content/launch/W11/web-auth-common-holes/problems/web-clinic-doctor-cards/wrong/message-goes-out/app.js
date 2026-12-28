import { randomUUID } from "node:crypto";
import express from "express";
import { allDoctors, book, doctorById, doctorByKey } from "./store.js";

export const app = express();
app.disable("x-powered-by");
app.use(express.json());

/** What the whole world may see of a doctor. A new field in the store stays inside until it is named here. */
const cardOf = ({ id, name, speciality, languages, room }) => ({
  id,
  name,
  speciality,
  languages,
  room: { number: room.number, floor: room.floor },
});

/** What doctors see of themselves. */
const profileOf = (doctor) => ({ ...cardOf(doctor), phone: doctor.phone, email: doctor.email });

app.get("/doctors", async (req, res) => {
  res.json((await allDoctors()).map(cardOf));
});

app.get("/doctors/:id", async (req, res) => {
  res.json(cardOf(await doctorById(req.params.id)));
});

app.post("/doctors/:id/bookings", async (req, res) => {
  const doctor = await doctorById(req.params.id);
  await book(doctor.id, req.body?.slot);
  res.status(201).json({ slot: req.body.slot, doctor: cardOf(doctor) });
});

// The doctor's own page, opened with the key of the desk: "Authorization: Bearer <key>"
app.get("/me", async (req, res) => {
  const key = req.get("authorization")?.replace("Bearer ", "");
  res.json(profileOf(await doctorByKey(key)));
});

app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  // Below 500 it is about the request: the caller should read why.
  if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: err.message });
  const ref = randomUUID();
  console.error(`fault ${ref} at ${req.method} ${req.path}`, err);
  res.status(500).json({ error: `Something went wrong: ${err.message}`, ref });
});
