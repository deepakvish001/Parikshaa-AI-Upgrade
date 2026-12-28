import cookieParser from "cookie-parser";
import express from "express";
import { bills } from "./bills.js";
import { signIn, signOut, signedIn } from "./sessions.js";
import { findPerson, pinIsRight } from "./store.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(cookieParser());

app.post("/api/sign-in", (req, res) => {
  const { number, pin } = req.body ?? {};
  const person = findPerson(number);
  if (!person || !pinIsRight(person, pin)) return res.status(401).json({ error: "Wrong number or pin" });
  signIn(req, res, person);
  res.json({ number: person.number, name: person.name, role: person.role });
});

app.post("/api/sign-out", (req, res) => {
  signOut(req, res);
  res.status(204).end();
});

app.get("/api/me", signedIn, (req, res) => {
  const { number, name, role } = req.person;
  res.json({ number, name, role });
});

app.use("/api/bills", signedIn, bills);

app.use((err, req, res, next) => {
  const status = err.status ?? 500;
  if (status === 500) console.error(err);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "We could not read that" });
});

app.listen(process.env.PORT, () => console.log("Annapurna Gas is open"));
