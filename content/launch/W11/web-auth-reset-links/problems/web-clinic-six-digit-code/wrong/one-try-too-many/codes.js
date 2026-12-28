import express from "express";
import { now, sendSms } from "./bench.js";
import { randomBelow } from "./dice.js";
import { addTry, patientByPhone, removeCode, saveCode, startSession } from "./store.js";

export const router = express.Router();

const CODE_MS = 10 * 60 * 1000;
const TRIES = 5;

router.post("/codes", async (req, res) => {
  const phone = req.body?.phone;
  if (typeof phone !== "string") return res.status(400).json({ error: "Your phone number, please" });
  // The answer goes first: its words and its time are the same for every phone.
  res.status(202).json({ message: "If this phone is with us, a code is on its way." });

  const patient = await patientByPhone(phone);
  if (patient === null) return;
  const code = String(randomBelow(1_000_000)).padStart(6, "0");
  await saveCode(phone, { code, endsAt: now() + CODE_MS });
  await sendSms({ to: phone, code });
});

router.post("/sign-in", async (req, res) => {
  const { phone, code } = req.body ?? {};
  if (typeof phone !== "string" || typeof code !== "string") {
    return res.status(400).json({ error: "Phone and code, please" });
  }
  // The try is counted before anything is compared, so tries at the same moment count too.
  const kept = await addTry(phone);
  const good = kept !== null && kept.tries - 1 <= TRIES && now() < kept.endsAt && kept.code === code;
  // Of two right tries at once, only the one that removed the code goes on.
  if (!good || !(await removeCode(phone))) return res.status(401).json({ error: "This code is not good" });

  const patient = await patientByPhone(phone);
  await startSession(res, phone);
  res.json({ name: patient.name });
});
