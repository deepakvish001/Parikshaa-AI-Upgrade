import { randomBytes } from "node:crypto";
import express from "express";
import { sendLetter } from "./bench.js";
import { addBooking, addPatient, patientById, patientByToken, updatePatient } from "./store.js";

export const router = express.Router();

router.post("/patients", async (req, res) => {
  const { name, email } = req.body ?? {};
  if (typeof name !== "string" || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "A name and an email, please" });
  }
  const token = randomBytes(32).toString("base64url");
  const patient = await addPatient({ name, email, confirmed: false, token });
  await sendLetter({
    to: email,
    subject: "Please confirm your email",
    link: `${req.protocol}://${req.headers.host}/confirm?token=${token}`,
  });
  res.status(201).json({ id: patient.id, name, email, confirmed: false });
});

// Opening the link only shows the page. Its button sends the POST below.
router.get("/confirm", (req, res) => {
  res.sendFile("confirm.html", { root: import.meta.dirname });
});

router.post("/confirm", async (req, res) => {
  const token = req.body?.token;
  // A patient who has confirmed holds no token (null), so a request without one must stop here.
  const patient = typeof token === "string" ? await patientByToken(token) : null;
  if (patient === null) return res.status(400).json({ error: "This link is not good any more" });
  await updatePatient(patient.id, { confirmed: true, token: null });
  res.json({ id: patient.id, confirmed: true });
});

router.post("/bookings", async (req, res) => {
  const { patientId, slot } = req.body ?? {};
  const patient = await patientById(patientId);
  if (patient === null) return res.status(404).json({ error: "No such patient" });
  if (!patient.confirmed) return res.status(403).json({ error: "Please confirm your email first" });
  res.status(201).json(await addBooking({ patientId, slot }));
});
