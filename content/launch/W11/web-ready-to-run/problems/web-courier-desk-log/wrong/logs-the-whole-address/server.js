import { randomUUID } from "node:crypto";
import express from "express";
import { createLogger } from "./log.js";
import { findParcel, openShift, shelve, whoHas } from "./shelf.js";

const app = express();

// First of all, so that a body that cannot be read has its line too.
app.use((req, res, next) => {
  const given = req.get("x-request-id") ?? "";
  const requestId = /^[A-Za-z0-9-]{1,40}$/.test(given) ? given : randomUUID();
  const began = performance.now();

  req.log = createLogger({ requestId });
  res.set("X-Request-Id", requestId);
  res.on("finish", () => {
    const status = res.statusCode;
    const level = status >= 500 ? "error" : status >= 400 ? "warn" : "info";
    const ms = Math.round(performance.now() - began);
    req.log[level]("request", { method: req.method, path: req.originalUrl, status, ms });
  });
  next();
});

app.use(express.json());

function staffOnly(req, res, next) {
  const token = req.get("authorization")?.replace("Bearer ", "") ?? req.query.token;
  if (whoHas(token) === undefined) return res.status(401).json({ error: "Log in first" });
  next();
}

app.post("/login", async (req, res) => {
  const token = await openShift(req.body ?? {}, req.log);
  if (token === null) return res.status(401).json({ error: "Wrong name or password" });
  res.json({ token });
});

app.post("/parcels", staffOnly, async (req, res) => {
  const { to, grams } = req.body ?? {};
  res.status(201).json(await shelve({ to, grams }, req.log));
});

// The printer at the desk opens a slip by its address alone, so the token stands in it.
app.get("/slips/:id", staffOnly, (req, res) => {
  const parcel = findParcel(req.params.id);
  if (parcel === undefined) return res.status(404).json({ error: "No such parcel" });
  res.json(parcel);
});

app.use((req, res) => {
  res.status(404).json({ error: "No such address" });
});

app.use((error, req, res, next) => {
  const status = error.status ?? 500;
  if (status === 500) req.log.error("failed", { error: error.message });
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "The body is not right" });
});

app.listen(process.env.PORT);
