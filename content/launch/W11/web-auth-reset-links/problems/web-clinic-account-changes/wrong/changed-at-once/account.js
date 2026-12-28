import { createHash, randomBytes } from "node:crypto";
import express from "express";
import { now, sendLetter } from "./bench.js";
import { allSessions, changeEmail, closeLinks, endSession, isPasswordOf, saveLink, setPassword, startSession, takeLink } from "./store.js";

export const router = express.Router();

const LINK_MS = 60 * 60 * 1000;
const keyOf = (token) => createHash("sha256").update(token).digest("hex");

router.post("/account/password", async (req, res) => {
  const { oldPassword, newPassword } = req.body ?? {};
  if (typeof oldPassword !== "string" || typeof newPassword !== "string") {
    return res.status(400).json({ error: "The old and the new password, please" });
  }
  if (!(await isPasswordOf(req.person.id, oldPassword))) return res.status(403).json({ error: "The old password is wrong" });
  if (newPassword.length < 10 || newPassword === oldPassword) {
    return res.status(400).json({ error: "The new password needs 10 characters or more, and must be a new one" });
  }
  await setPassword(req.person.id, newPassword);

  // Whatever was opened with the old password is closed: links, and every session.
  await closeLinks(req.person.id);
  const mine = (await allSessions()).filter((s) => s.personId === req.person.id);
  await Promise.all(mine.map((s) => endSession(s.id)));

  // This browser has just proved who it is, so it goes on, under a new id.
  await startSession(res, req.person.id);
  res.status(204).end();
});

router.post("/account/email", async (req, res) => {
  const { password, email } = req.body ?? {};
  if (typeof password !== "string" || typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ error: "Your password and the new email, please" });
  }
  if (!(await isPasswordOf(req.person.id, password))) return res.status(403).json({ error: "The password is wrong" });

  await changeEmail(req.person.id, email);
  await closeLinks(req.person.id, "email");
  const token = randomBytes(32).toString("base64url");
  await saveLink({ key: keyOf(token), kind: "email", personId: req.person.id, email, endsAt: now() + LINK_MS });
  await sendLetter({
    to: email,
    subject: "Please confirm your new email",
    link: `${process.env.SITE_URL}/confirm-email?token=${token}`,
  });
  await sendLetter({ to: req.person.email, subject: "Somebody asked to change the email of your account. Was it you?" });
  res.status(202).json({ message: "Please open the letter at the new address." });
});

router.post("/confirm-email", async (req, res) => {
  const token = req.body?.token;
  const link = typeof token === "string" ? await takeLink("email", keyOf(token)) : null;
  if (link === null || now() >= link.endsAt) return res.status(400).json({ error: "This link is not good any more" });

  // The address may have found an owner since the letter went out: the store decides, in one step.
  const changed = await changeEmail(link.personId, link.email);
  if (!changed) return res.status(409).json({ error: "This email belongs to another account" });
  await closeLinks(link.personId);
  res.json({ email: link.email });
});
