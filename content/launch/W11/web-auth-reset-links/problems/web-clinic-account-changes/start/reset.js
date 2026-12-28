import { createHash, randomBytes } from "node:crypto";
import express from "express";
import { now, sendLetter } from "./bench.js";
import { allSessions, closeLinks, endSession, personByEmail, saveLink, setPassword, takeLink } from "./store.js";

// The forgotten password, as it was done before: finished, and only here to be read.
export const router = express.Router();

const keyOf = (token) => createHash("sha256").update(token).digest("hex");

router.post("/forgot", async (req, res) => {
  const email = req.body?.email;
  if (typeof email !== "string") return res.status(400).json({ error: "Your email, please" });
  res.status(202).json({ message: "If this email is with us, a letter is on its way." });

  const person = await personByEmail(email);
  if (person === null) return;
  const token = randomBytes(32).toString("base64url");
  await saveLink({ key: keyOf(token), kind: "reset", personId: person.id, endsAt: now() + 15 * 60 * 1000 });
  await sendLetter({
    to: person.email,
    subject: "A new password for Neem Tree Clinic",
    link: `${process.env.SITE_URL}/reset?token=${token}`,
  });
});

router.post("/reset", async (req, res) => {
  const { token, password } = req.body ?? {};
  if (typeof token !== "string") return res.status(400).json({ error: "This link is not good any more" });
  if (typeof password !== "string" || password.length < 10) {
    return res.status(400).json({ error: "The new password needs 10 characters or more" });
  }
  const link = await takeLink("reset", keyOf(token));
  if (link === null || now() >= link.endsAt) return res.status(400).json({ error: "This link is not good any more" });
  await setPassword(link.personId, password);
  await closeLinks(link.personId);
  const theirs = (await allSessions()).filter((s) => s.personId === link.personId);
  await Promise.all(theirs.map((s) => endSession(s.id)));
  res.status(204).end();
});
