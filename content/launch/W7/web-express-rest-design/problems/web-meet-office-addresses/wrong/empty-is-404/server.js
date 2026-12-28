import express from "express";
import { addAthlete, allEvents, athletesOf, findAthlete, findEvent } from "./register.js";

const app = express();
app.use(express.json());

// Every address under /events/:id first asks whether there is such an event.
function knownEvent(req, res, next) {
  const event = findEvent(req.params.id);
  if (event === undefined) return res.status(404).json({ error: "No such event" });
  res.locals.event = event;
  next();
}

app.get("/events", (req, res) => {
  res.json(allEvents());
});

app.get("/events/:id", knownEvent, (req, res) => {
  res.json(res.locals.event);
});

app.get("/events/:id/athletes", knownEvent, (req, res) => {
  const entered = athletesOf(res.locals.event.id);
  if (entered.length === 0) return res.status(404).json({ error: "No athletes found" });
  res.json(entered);
});

app.post("/events/:id/athletes", knownEvent, (req, res) => {
  const { id } = res.locals.event;
  const athlete = addAthlete(id, req.body);
  res.status(201).location(`/events/${id}/athletes/${athlete.bib}`).json(athlete);
});

app.get("/events/:id/athletes/:bib", knownEvent, (req, res) => {
  const athlete = findAthlete(Number(req.params.bib));
  if (athlete === undefined || athlete.eventId !== res.locals.event.id) {
    return res.status(404).json({ error: "No such athlete in this event" });
  }
  res.json(athlete);
});

app.listen(process.env.PORT, () => console.log("The meet office is open"));
