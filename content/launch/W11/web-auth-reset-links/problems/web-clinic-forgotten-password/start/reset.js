import { randomBytes } from "node:crypto";
import express from "express";
import { now, sendLetter } from "./bench.js";
import { findLink, personByEmail, removeLink, saveLink, setPassword, startSession } from "./store.js";

export const router = express.Router();

router.post("/forgot", async (req, res) => {
  const email = req.body?.email;
  if (typeof email !== "string") return res.status(400).json({ error: "Your email, please" });
  const person = await personByEmail(email);
  if (person === null) return res.status(404).json({ error: "We do not know this email" });

  const token = randomBytes(32).toString("base64url");
  await saveLink(token, { personId: person.id });
  await sendLetter({
    to: person.email,
    subject: "A new password for Neem Tree Clinic",
    link: `${process.env.SITE_URL}/reset?token=${token}`,
  });
  res.status(202).json({ message: "A letter is on its way." });
});

router.post("/reset", async (req, res) => {
  const { token, password } = req.body ?? {};
  const kept = await findLink(token);
  if (kept === null) return res.status(400).json({ error: "This link is not good any more" });
  await setPassword(kept.personId, password);
  await startSession(res, kept.personId);
  res.status(204).end();
});
