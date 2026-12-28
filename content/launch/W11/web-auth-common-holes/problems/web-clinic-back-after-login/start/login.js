import express from "express";
import { loginPage } from "./pages.js";
import { findPatient, startSession, whoIs } from "./store.js";

export const login = express.Router();

login.get("/login", (req, res) => {
  const next = req.query.next ?? "/";
  if (whoIs(req)) return res.redirect(303, next); // logged in already
  res.send(loginPage(next));
});

login.post("/login", async (req, res) => {
  const { email, password, next } = req.body ?? {};
  const patient = await findPatient({ email, password });
  if (patient === null) return res.status(401).json({ error: "Email or password is wrong" });
  startSession(res, patient);
  res.redirect(303, next ?? "/");
});
