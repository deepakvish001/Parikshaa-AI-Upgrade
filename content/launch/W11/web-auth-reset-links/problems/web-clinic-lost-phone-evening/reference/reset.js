import { createHash, randomBytes } from "node:crypto";
import express from "express";
import { now, sendLetter } from "./bench.js";
import { allSessions, endSession, linksOf, personByEmail, removeLink, saveLink, setPassword, takeLink } from "./store.js";

export const router = express.Router();

const LINK_MS = 15 * 60 * 1000;
const keyOf = (token) => createHash("sha256").update(token).digest("hex");

router.post("/forgot", async (req, res) => {
  const email = req.body?.email;
  if (typeof email !== "string") return res.status(400).json({ error: "Your email, please" });
  // The answer goes first: its words and its time are the same for every email.
  res.status(202).json({ message: "If this email is with us, a letter is on its way." });

  const person = await personByEmail(email);
  if (person === null) return;
  const token = randomBytes(32).toString("base64url");
  // Only the newest link is good.
  for (const link of await linksOf(person.id)) await removeLink(link.key);
  await saveLink({ key: keyOf(token), personId: person.id, endsAt: now() + LINK_MS });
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
  // Taken and removed in one step: of two requests at once, only one gets it.
  const link = await takeLink(keyOf(token));
  if (link === null || now() >= link.endsAt) return res.status(400).json({ error: "This link is not good any more" });

  // The password first: from here on nobody can log in with the old one.
  await setPassword(link.personId, password);
  const theirs = (await allSessions()).filter((s) => s.personId === link.personId);
  await Promise.all(theirs.map((s) => endSession(s.id)));
  res.status(204).end();
});
