import cookieParser from "cookie-parser";
import express from "express";
import { checkPin, endSession, requireSignIn, startSession } from "./people.js";
import { bookings } from "./routes/bookings.js";
import { office } from "./routes/office.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(cookieParser());

app.post("/api/sign-in", (req, res) => {
  const person = checkPin(req.body?.number, req.body?.pin);
  if (!person) return res.status(401).json({ error: "Wrong number or pin" });
  startSession(req, res, person);
  res.json({ number: person.number, name: person.name, role: person.role });
});

app.post("/api/sign-out", (req, res) => {
  endSession(req, res);
  res.status(204).end();
});

app.get("/api/me", requireSignIn, (req, res) => {
  const { number, name, role } = req.person;
  res.json({ number, name, role });
});

app.use("/api/bookings", requireSignIn, bookings);
app.use("/api/office", requireSignIn, office);

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read that" });
});

app.listen(process.env.PORT, () => console.log("The booking desk is open"));
