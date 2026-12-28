import express from "express";
import { addNote, addRound, notes, roleOf } from "./desk.js";

const app = express();
app.use(express.json({ limit: "10mb" }));

const refuse = (res, status, error) => res.status(status).json({ error });

app.post("/notes", (req, res) => {
  const { building, text } = req.body ?? {};
  if (!building || !text) return refuse(res, 400, "A note needs a building and a text");
  res.status(201).json(addNote(building, text));
});

app.get("/notes", (req, res) => {
  res.json(notes);
});

app.post("/rounds", (req, res) => {
  const { rider, stops } = req.body ?? {};
  if (!rider || !Array.isArray(stops)) return refuse(res, 400, "A round needs a rider and stops");
  res.status(201).json(addRound(rider, stops));
});

// Express comes here, with four parameters, when something above has failed. `err.type` says what.
app.use((err, req, res, next) => {
  refuse(res, 500, "Something went wrong");
});

app.listen(process.env.PORT, () => console.log("Annapurna Tiffins is open"));
