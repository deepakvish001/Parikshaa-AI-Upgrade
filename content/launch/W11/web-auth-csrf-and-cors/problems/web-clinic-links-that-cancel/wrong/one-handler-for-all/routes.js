import { Router } from "express";
import { askPage, listPage } from "./pages.js";
import { allVisits, deskSignIn, endSession, setStatus, signIn, visitsOf, whoIs } from "./store.js";

export const routes = Router();

// ---- Patients: they often come from the link in our reminder mail ----

routes.post("/login", (req, res) => {
  const id = signIn(req.body?.phone, req.body?.pin);
  if (id === null) return res.status(401).send("Wrong phone or pin");
  res.cookie("sid", id, { httpOnly: true, sameSite: "lax" });
  res.redirect(303, "/appointments");
});

function patientOnly(req, res, next) {
  req.patient = whoIs(req.cookies.sid);
  if (!req.patient?.phone) return res.status(401).send("Please log in");
  next();
}

routes.get("/appointments", patientOnly, (req, res) => {
  res.send(listPage(visitsOf(req.patient)));
});

routes.all("/appointments/:id/cancel", patientOnly, (req, res) => {
  const visit = visitsOf(req.patient).find((v) => v.id === req.params.id);
  if (!visit) return res.status(404).send("No such appointment");
  if (req.method === "GET") {
    return res.send(askPage(`Cancel ${visit.doctor}, ${visit.at}?`, `/appointments/${visit.id}/cancel`, "Yes, cancel it"));
  }
  setStatus(visit.id, "cancelled");
  res.redirect(303, "/appointments");
});

routes.get("/logout", (req, res) => {
  res.send(askPage("Log out?", "/logout", "Yes, log out"));
});

routes.post("/logout", (req, res) => {
  endSession(req.cookies.sid);
  res.clearCookie("sid");
  res.redirect(303, "/");
});

// ---- Reception: always opened from the bookmark on the desk's computer ----

routes.post("/desk/login", (req, res) => {
  const id = deskSignIn(req.body?.pin);
  if (id === null) return res.status(401).send("Wrong pin");
  res.cookie("desk", id, { httpOnly: true, sameSite: "strict" });
  res.redirect(303, "/desk/appointments");
});

function deskOnly(req, res, next) {
  if (whoIs(req.cookies.desk) !== "reception") return res.status(401).send("Reception only");
  next();
}

routes.get("/desk/appointments", deskOnly, (req, res) => {
  res.send(listPage(allVisits()));
});

// This one is right already: it changes something, so it is a POST.
routes.post("/desk/appointments/:id/arrived", deskOnly, (req, res) => {
  setStatus(req.params.id, "arrived");
  res.redirect(303, "/desk/appointments");
});
