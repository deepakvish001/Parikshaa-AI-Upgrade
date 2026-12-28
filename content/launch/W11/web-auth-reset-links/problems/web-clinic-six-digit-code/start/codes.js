import express from "express";
import { now, sendSms } from "./bench.js";
import { randomBelow } from "./dice.js";
import { addTry, findCode, patientByPhone, removeCode, saveCode, setTries, startSession } from "./store.js";

export const router = express.Router();

router.post("/codes", async (req, res) => {
  const phone = req.body?.phone;
  if (typeof phone !== "string") return res.status(400).json({ error: "Your phone number, please" });
  const patient = await patientByPhone(phone);
  if (patient === null) return res.status(404).json({ error: "We do not know this phone" });

  const code = String(randomBelow(1_000_000));
  await saveCode(phone, { code });
  await sendSms({ to: phone, code });
  res.status(202).json({ message: "The code is on its way." });
});

router.post("/sign-in", async (req, res) => {
  const { phone, code } = req.body ?? {};
  if (typeof phone !== "string" || typeof code !== "string") {
    return res.status(400).json({ error: "Phone and code, please" });
  }
  const kept = await findCode(phone);
  if (kept === null || kept.code !== code) return res.status(401).json({ error: "This code is not good" });
  const patient = await patientByPhone(phone);
  await startSession(res, phone);
  res.json({ name: patient.name });
});
