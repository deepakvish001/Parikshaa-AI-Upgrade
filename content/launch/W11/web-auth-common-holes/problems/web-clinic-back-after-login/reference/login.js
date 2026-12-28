import express from "express";
import { loginPage } from "./pages.js";
import { findPatient, startSession, whoIs } from "./store.js";

export const login = express.Router();

// One slash, then neither / nor \. After that anything but control characters: \P{Cc}.
const OWN_PATH = /^\/(?![/\\])\P{Cc}*$/u;

/** Where to go after the login: the path that was asked for, or "/" if it is not one of our own. */
const ownPath = (next) => (typeof next === "string" && OWN_PATH.test(next) ? next : "/");

login.get("/login", (req, res) => {
  const next = ownPath(req.query.next);
  if (whoIs(req)) return res.redirect(303, next); // logged in already
  res.send(loginPage(next));
});

login.post("/login", async (req, res) => {
  const { email, password, next } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ error: "Email and password must be texts" });
  }
  const patient = await findPatient({ email, password });
  if (patient === null) return res.status(401).json({ error: "Email or password is wrong" });
  startSession(res, patient);
  res.redirect(303, ownPath(next));
});
