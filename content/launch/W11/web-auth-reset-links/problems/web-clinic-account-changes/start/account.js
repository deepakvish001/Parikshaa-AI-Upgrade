import { createHash, randomBytes } from "node:crypto";
import express from "express";
import { now, sendLetter } from "./bench.js";
import { allSessions, changeEmail, closeLinks, endSession, isPasswordOf, saveLink, setPassword, startSession, takeLink } from "./store.js";

export const router = express.Router();

// server.js lets only logged-in people come to /account/…: they are in req.person.
router.post("/account/password", async (req, res) => {
  const { newPassword } = req.body ?? {};
  await setPassword(req.person.id, newPassword);
  res.status(204).end();
});

router.post("/account/email", async (req, res) => {
  const { email } = req.body ?? {};
  await changeEmail(req.person.id, email);
  res.status(202).json({ message: "Your email is changed." });
});

// POST /confirm-email is yours to write.
