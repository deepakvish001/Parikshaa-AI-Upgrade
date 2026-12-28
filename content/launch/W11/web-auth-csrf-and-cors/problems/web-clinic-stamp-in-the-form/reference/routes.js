import { Router } from "express";
import { findPatient } from "./clinic.js";
import { logIn } from "./sessions.js";
import { stampFits, stampOf } from "./stamp.js";
import { loginForm, noteForm } from "./views.js";

export const routes = Router();

// Every form goes out through here, so none can leave without its stamp.
const show = (form, req, res, more = {}) => form(res, { typed: req.body, ...more, stamp: stampOf(req.session) });

// Stands before every POST. Without the right stamp nothing is done: the same form comes again.
const stamped = (form) => (req, res, next) => {
  if (stampFits(req)) return next();
  show(form, req, res, { status: 403, problem: "This page was too old. Please send it once more." });
};

routes.get("/login", (req, res) => show(loginForm, req, res));

routes.post("/login", stamped(loginForm), (req, res) => {
  const patient = findPatient(req.body?.phone, req.body?.pin);
  if (!patient) return show(loginForm, req, res, { status: 401, problem: "Wrong phone or pin" });
  logIn(req, res, patient);
  res.redirect(303, "/note");
});

function patientOnly(req, res, next) {
  if (!req.session.patient) return res.redirect(303, "/login");
  next();
}

routes.get("/note", patientOnly, (req, res) => show(noteForm, req, res));

routes.post("/note", patientOnly, stamped(noteForm), (req, res) => {
  const text = req.body?.text;
  if (typeof text !== "string" || text.trim() === "") {
    return show(noteForm, req, res, { status: 400, problem: "Please write something" });
  }
  req.session.patient.notes.push(text);
  res.redirect(303, "/notes");
});

routes.get("/notes", patientOnly, (req, res) => res.json(req.session.patient.notes));
