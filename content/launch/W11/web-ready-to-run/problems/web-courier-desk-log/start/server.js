import express from "express";
import { findParcel, openShift, shelve, whoHas } from "./shelf.js";

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.method, req.originalUrl, req.body);
  next();
});

function staffOnly(req, res, next) {
  const token = req.get("authorization")?.replace("Bearer ", "") ?? req.query.token;
  if (whoHas(token) === undefined) return res.status(401).json({ error: "Log in first" });
  next();
}

app.post("/login", async (req, res) => {
  const token = await openShift(req.body ?? {}, console);
  if (token === null) return res.status(401).json({ error: "Wrong name or password" });
  res.json({ token });
});

app.post("/parcels", staffOnly, async (req, res) => {
  const { to, grams } = req.body ?? {};
  res.status(201).json(await shelve({ to, grams }, console));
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
  if (status === 500) console.error(error);
  res.status(status).json({ error: status === 500 ? "Something went wrong" : "The body is not right" });
});

app.listen(process.env.PORT);
