import express from "express";
import listen from "./listen.js";
import { counter, recordings } from "./tapes.js";

const app = express();

app.get("/recordings", (req, res) => {
  res.json([...recordings.keys()].map((id) => ({ id, bytes: recordings.get(id).length })));
});

// Express sends a HEAD here too.
app.get("/recordings/:id", listen);

// How many bytes have been read from the tapes since the start.
app.get("/tape-counter", (req, res) => res.json({ bytes: counter.bytes }));

app.listen(process.env.PORT, () => console.log("The recordings are ready"));
