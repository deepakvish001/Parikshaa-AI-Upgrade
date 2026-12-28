import express from "express";
import { readSheet } from "./sheets.js";

const app = express();

app.get("/match", (req, res, next) => {
  readSheet("match", (error, match) => {
    if (error) return next(error);
    res.json(match);
  });
});

app.get("/medals", (req, res, next) => {
  readSheet("medals", (error, medals) => {
    if (error) return next(error);
    res.json(medals);
  });
});

app.get("/next", (req, res, next) => {
  readSheet("next", (error, events) => {
    if (error) return next(error);
    res.json(events);
  });
});

app.use((req, res, next) => next(new Error("Unknown address")));

// Four parameters, after all the routes: every error that is handed on ends here.
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("The scoreboard is on"));
