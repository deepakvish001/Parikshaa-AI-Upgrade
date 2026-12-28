import cookieParser from "cookie-parser";
import { randomBytes } from "node:crypto";
import express from "express";
import { bookPage } from "./book-page.js";
import { findByRoom, findGuest } from "./guests.js";
import { addNote, allNotes, changeNote, findNote, removeNote } from "./notes.js";
import { escape } from "./html.js";
import { printPage } from "./print-page.js";
import { isOwner, mayChange } from "./rights.js";

const app = express();
const sessions = new Map();
app.use(express.json());
app.use(cookieParser());
app.use(express.static("public"));
app.use((req, res, next) => {
  req.guestId = sessions.get(req.cookies.sid);
  next();
});

app.post("/api/signin", async (req, res) => {
  const guest = await findByRoom(req.body?.room, req.body?.code);
  if (guest === undefined) return res.status(401).json({ error: "Wrong room or code" });
  const sid = randomBytes(16).toString("hex");
  sessions.set(sid, guest.id);
  res.cookie("sid", sid, { httpOnly: true, sameSite: "lax" });
  res.json({ name: guest.name });
});

app.post("/api/signout", (req, res) => {
  sessions.delete(req.cookies.sid);
  res.clearCookie("sid", { httpOnly: true, sameSite: "lax" });
  res.status(204).end();
});

app.get("/", async (req, res) => {
  res.send(bookPage(allNotes(), await findGuest(req.guestId)));
});

app.get("/print", async (req, res) => {
  if (!(await isOwner(req.guestId))) return res.status(403).send("Only for the owner");
  res.send(printPage(allNotes()));
});

const signedIn = (req, res, next) => {
  if (req.guestId === undefined) return res.status(401).json({ error: "Please sign in" });
  next();
};

/** The given fields, trimmed; null when one of them is missing or too long. */
function read(body, limits) {
  const out = {};
  for (const [field, most] of Object.entries(limits)) {
    const value = body?.[field];
    if (typeof value !== "string" || value.trim() === "" || value.length > most) return null;
    out[field] = value.trim();
  }
  return out;
}

app.get("/api/notes", (req, res) => {
  res.json(allNotes());
});

app.post("/api/notes", signedIn, async (req, res) => {
  const sent = read(req.body, { town: 100, title: 100, text: 1000 });
  if (sent === null) return res.status(400).json({ error: "A note needs a town, a title and a text" });
  const { id, name } = await findGuest(req.guestId);
  res.status(201).json(addNote({ by: id, name, ...sent, town: escape(sent.town) }));
});

app.patch("/api/notes/:id", signedIn, async (req, res) => {
  const note = findNote(req.params.id);
  if (note === undefined) return res.status(404).json({ error: "No such note" });
  if (!(await mayChange(req.guestId, note))) return res.status(403).json({ error: "Not your note" });
  const sent = read(req.body, { title: 100, text: 1000 });
  if (sent === null) return res.status(400).json({ error: "A note needs a title and a text" });
  res.json(changeNote(note.id, sent));
});

app.delete("/api/notes/:id", signedIn, async (req, res) => {
  const note = findNote(req.params.id);
  if (note === undefined) return res.status(404).json({ error: "No such note" });
  if (!(await mayChange(req.guestId, note))) return res.status(403).json({ error: "Not your note" });
  removeNote(note.id);
  res.status(204).end();
});

app.listen(process.env.PORT, () => console.log("The guest book is open"));
