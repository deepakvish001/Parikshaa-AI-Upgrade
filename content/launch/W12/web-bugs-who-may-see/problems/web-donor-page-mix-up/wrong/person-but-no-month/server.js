import cookieParser from "cookie-parser";
import express from "express";
import { keep } from "./cache.js";
import { readingsSoFar } from "./ledger.js";
import me from "./me.js";
import open from "./open.js";
import { closeSession, openSession, whoIs } from "./people.js";

const app = express();
const cookie = { httpOnly: true, sameSite: "lax" };
app.use(express.json());
app.use(cookieParser());
app.use(express.static("public"));
app.use((req, res, next) => {
  req.person = whoIs(req.cookies.sid);
  next();
});

app.post("/api/signin", (req, res) => {
  const session = openSession(req.body?.phone, req.body?.pin);
  if (session === null) return res.status(401).json({ error: "Wrong phone or pin" });
  res.cookie("sid", session.sid, cookie);
  res.json({ name: session.person.name });
});

app.post("/api/signout", (req, res) => {
  closeSession(req.cookies.sid);
  res.clearCookie("sid", cookie);
  res.status(204).end();
});

app.use("/api", keep);
app.use("/api/me", me);
app.use("/api", open);

app.get("/ops/readings", (req, res) => {
  res.json(readingsSoFar());
});

app.use((err, req, res, next) => {
  if (err.status === 400) return res.status(400).json({ error: "The body could not be read" });
  console.error(err.message);
  res.status(503).json({ error: "The ledger is busy, please try again" });
});

app.listen(process.env.PORT, () => console.log("The trust's page is open"));
