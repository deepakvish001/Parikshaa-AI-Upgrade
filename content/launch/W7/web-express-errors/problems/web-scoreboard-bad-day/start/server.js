import express from "express";
import { readSheet } from "./sheets.js";

const app = express();

// When something goes wrong
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong" });
});

app.get("/match", (req, res, next) => {
  readSheet("match", (error, match) => {
    if (error) return next(error);
    res.json(match);
  });
});

app.get("/medals", (req, res) => {
  readSheet("medals", (error, medals) => {
    if (error) return res.json({ error: error.message });
    res.json(medals);
  });
});

app.get("/next", (req, res, next) => {
  readSheet("next", (error, events) => {
    if (error) return next(error);
    res.json(events);
  });
});

app.listen(process.env.PORT, () => console.log("The scoreboard is on"));
