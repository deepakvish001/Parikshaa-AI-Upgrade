import { Router } from "express";
import { findPatient } from "./clinic.js";
import { logIn } from "./sessions.js";
import { loginForm, noteForm } from "./views.js";

export const routes = Router();

routes.get("/login", (req, res) => loginForm(res, {}));

routes.post("/login", (req, res) => {
  const patient = findPatient(req.body?.phone, req.body?.pin);
  if (!patient) return loginForm(res, { typed: req.body, status: 401, problem: "Wrong phone or pin" });
  logIn(req, res, patient);
  res.redirect(303, "/note");
});

function patientOnly(req, res, next) {
  if (!req.session.patient) return res.redirect(303, "/login");
  next();
}

routes.get("/note", patientOnly, (req, res) => noteForm(res, {}));

routes.post("/note", patientOnly, (req, res) => {
  const text = req.body?.text;
  if (typeof text !== "string" || text.trim() === "") {
    return noteForm(res, { typed: req.body, status: 400, problem: "Please write something" });
  }
  req.session.patient.notes.push(text);
  res.redirect(303, "/notes");
});

routes.get("/notes", patientOnly, (req, res) => res.json(req.session.patient.notes));
