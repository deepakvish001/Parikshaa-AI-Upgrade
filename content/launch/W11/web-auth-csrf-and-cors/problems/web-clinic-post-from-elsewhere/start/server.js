import cookieParser from "cookie-parser";
import express from "express";
import { patientOf, signIn, visitsOf } from "./clinic.js";
import { ownPagesOnly } from "./guard.js";

const app = express();
app.use(ownPagesOnly);
app.use(express.urlencoded(), express.json(), cookieParser());

app.post("/login", (req, res) => {
  const id = signIn(req.body?.phone, req.body?.pin);
  if (id === null) return res.status(401).json({ error: "Wrong phone or pin" });
  res.cookie("sid", id, { httpOnly: true, sameSite: "lax" });
  res.redirect(303, "/appointments");
});

app.use((req, res, next) => {
  req.patient = patientOf(req);
  if (!req.patient) return res.status(401).json({ error: "Please log in" });
  next();
});

app.get("/appointments", (req, res) => {
  res.json(visitsOf(req.patient).map(({ id, at, status }) => ({ id, at, status })));
});

app.post("/appointments/:id/cancel", (req, res) => {
  const visit = visitsOf(req.patient).find((v) => v.id === req.params.id);
  if (!visit) return res.status(404).json({ error: "No such appointment" });
  visit.status = "cancelled";
  res.redirect(303, "/appointments");
});

app.get("/phone", (req, res) => res.json({ phone: req.patient.phone }));

app.put("/phone", (req, res) => {
  if (typeof req.body?.phone !== "string") return res.status(400).json({ error: "Which phone?" });
  req.patient.phone = req.body.phone;
  res.json({ phone: req.patient.phone });
});

app.listen(process.env.PORT, () => console.log("The clinic is open"));
