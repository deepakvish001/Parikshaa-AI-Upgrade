import cookieParser from "cookie-parser";
import express from "express";
import { cache } from "./cache.js";
import { HOURS, signIn, TODAY, whoIs } from "./clinic.js";
import { forEveryPage, forOurFronts } from "./cors.js";

const app = express();

app.use(cache);

// The answers are in English or in Hindi, as the browser asks.
app.use((req, res, next) => {
  req.lang = req.acceptsLanguages("en", "hi") || "en";
  res.vary("Accept-Language");
  next();
});

app.get("/hours", forEveryPage, (req, res) => {
  res.set("Cache-Control", "public, max-age=300").json(HOURS[req.lang]);
});

app.use(forOurFronts);
app.use(express.json(), cookieParser());

app.post("/login", (req, res) => {
  const id = signIn(req.body?.phone, req.body?.pin);
  if (id === null) return res.status(401).json({ error: "Wrong phone or pin" });
  res.cookie("sid", id, { httpOnly: true, sameSite: "lax" });
  res.status(204).end();
});

// Who sits today: no secret, and the same for everybody, so the cache may keep it.
app.get("/doctors", (req, res) => {
  res.set("Cache-Control", "public, max-age=300").json(TODAY[req.lang]);
});

// One person's own list: no shared cache may keep it.
app.get("/appointments", (req, res) => {
  res.set("Cache-Control", "private, no-store");
  const person = whoIs(req.cookies.sid);
  if (!person) return res.status(401).json({ error: "Please log in" });
  res.json({ name: person.name, list: person.list });
});

app.listen(process.env.PORT, () => console.log("The API is up"));
