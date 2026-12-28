import express from "express";
import { addAthlete, allEvents, athletesOf, findAthlete, findEvent } from "./register.js";

const app = express();
app.use(express.json());

app.get("/getEvents", (req, res) => {
  res.json(allEvents());
});

app.get("/getEvent", (req, res) => {
  const event = findEvent(req.query.id);
  if (event === undefined) return res.json({ error: "No such event" });
  res.json(event);
});

app.get("/getAthletes", (req, res) => {
  res.json(athletesOf(req.query.event));
});

app.get("/getAthlete", (req, res) => {
  const athlete = findAthlete(Number(req.query.bib));
  if (athlete === undefined) return res.json({ error: "No such athlete" });
  res.json(athlete);
});

app.post("/addAthlete", (req, res) => {
  res.json(addAthlete(req.query.event, req.body));
});

app.listen(process.env.PORT, () => console.log("The meet office is open"));
