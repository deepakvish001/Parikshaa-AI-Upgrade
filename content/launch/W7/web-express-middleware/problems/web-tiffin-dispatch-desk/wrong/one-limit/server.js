import { randomUUID } from "node:crypto";
import express from "express";
import { addNote, addRound, notes, roleOf } from "./desk.js";

const app = express();

app.use((req, res, next) => {
  const requestId = randomUUID();
  res.locals.requestId = requestId;
  res.set("X-Request-Id", requestId);
  res.on("finish", () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${requestId}`));
  next();
});

const refuse = (res, status, error) => res.status(status).json({ error, requestId: res.locals.requestId });

const only = (...allowed) => (req, res, next) => {
  const role = roleOf(req.get("X-Staff-Key"));
  if (!role) return refuse(res, 401, "Show your key");
  if (!allowed.includes(role)) return refuse(res, 403, "Not with this key");
  next();
};

const readJson = express.json({ limit: 8192 });

app.post("/notes", readJson, (req, res) => {
  const { building, text } = req.body ?? {};
  if (!building || !text) return refuse(res, 400, "A note needs a building and a text");
  res.status(201).json(addNote(building, text));
});

app.get("/notes", only("rider", "dispatcher"), (req, res) => {
  res.json(notes);
});

app.post("/rounds", only("dispatcher"), readJson, (req, res) => {
  const { rider, stops } = req.body ?? {};
  if (!rider || !Array.isArray(stops)) return refuse(res, 400, "A round needs a rider and stops");
  res.status(201).json(addRound(rider, stops));
});

app.use((req, res) => {
  refuse(res, 404, "Nothing here");
});

// Express comes here, with four parameters, when something above has failed. `err.type` says what.
app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") return refuse(res, 413, "Too big");
  if (err.type === "entity.parse.failed") return refuse(res, 400, "This JSON is broken");
  refuse(res, 500, "Something went wrong");
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
