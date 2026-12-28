import express from "express";
import { sendLetter } from "./bench.js";
import { addBooking, addPatient, patientById, patientByToken, updatePatient } from "./store.js";

export const router = express.Router();

router.post("/patients", async (req, res) => {
  const { name, email } = req.body ?? {};
  if (typeof name !== "string" || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "A name and an email, please" });
  }
  const patient = await addPatient({ name, email, confirmed: false });
  const token = String(patient.id);
  await updatePatient(patient.id, { token });
  await sendLetter({
    to: email,
    subject: "Please confirm your email",
    link: `http://${req.headers.host}/confirm?token=${token}`,
  });
  res.status(201).json({ id: patient.id, name, email, confirmed: false });
});

// The page confirm.html can be sent with: res.sendFile("confirm.html", { root: import.meta.dirname })
router.get("/confirm", async (req, res) => {
  const patient = await patientByToken(req.query.token);
  if (patient === null) return res.status(400).json({ error: "This link is not good" });
  await updatePatient(patient.id, { confirmed: true });
  res.json({ id: patient.id, confirmed: true });
});

router.post("/bookings", async (req, res) => {
  const { patientId, slot } = req.body ?? {};
  const patient = await patientById(patientId);
  if (patient === null) return res.status(404).json({ error: "No such patient" });
  res.status(201).json(await addBooking({ patientId, slot }));
});
