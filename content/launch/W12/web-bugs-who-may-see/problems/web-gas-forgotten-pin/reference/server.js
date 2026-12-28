import cookieParser from "cookie-parser";
import express from "express";
import { deliveriesOf, findCustomer, pinIs } from "./customers.js";
import pins from "./pins.js";
import { closeSession, openSession, whoIs } from "./sessions.js";
import { outbox } from "./sms.js";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(express.static("public", { extensions: ["html"] }));

/** `next` when it is a page of our own site, read as a browser would read it; else the first page. */
function pageAfter(next) {
  if (typeof next !== "string" || !next.startsWith("/")) return "/";
  const here = "http://annapurna.invalid";
  return URL.parse(next, here)?.origin === here ? next : "/";
}

app.post("/api/signin", (req, res) => {
  const { consumer, pin, next } = req.body ?? {};
  if (!pinIs(consumer, pin)) return res.status(401).json({ error: "Wrong consumer number or pin" });
  res.cookie("sid", openSession(consumer), { httpOnly: true, sameSite: "lax" });
  res.json({ name: findCustomer(consumer).name, goTo: pageAfter(next) });
});

app.post("/api/signout", (req, res) => {
  closeSession(req.cookies.sid);
  res.clearCookie("sid", { httpOnly: true, sameSite: "lax" });
  res.status(204).end();
});

app.use("/api/pin", pins);

app.use("/api/me", (req, res, next) => {
  req.customer = findCustomer(whoIs(req.cookies.sid));
  if (req.customer === undefined) return res.status(401).json({ error: "Please sign in" });
  next();
});

app.get("/api/me", (req, res) => {
  const { consumer, name } = req.customer;
  res.json({ consumer, name });
});

app.get("/api/me/deliveries", (req, res) => {
  res.json(deliveriesOf(req.customer.consumer, req.query.month));
});

app.get("/ops/outbox", (req, res) => {
  res.json(outbox);
});

app.listen(process.env.PORT, () => console.log("Annapurna Gas is open"));
