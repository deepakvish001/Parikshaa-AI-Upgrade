import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const bookings = [];

const Time = z.iso.datetime({ offset: true, error: "A date, a time and a zone, as in 2026-11-14T09:00:00+05:30" });
const Players = z.int("A whole number of players").min(1, "At least 1 player");

const Fields = z.object({
  ground: z.string().min(1, "Which ground?"),
  start: Time,
  end: Time,
  minPlayers: Players,
  maxPlayers: Players,
});

// A rule between two fields is looked at when these two are right, whatever the others are.
const right = (a, b) => ({ value }) => {
  const pair = Fields.pick({ [a]: true, [b]: true });
  return pair.safeParse(value).success;
};

const HOUR = 60 * 60 * 1000;
const length = ({ start, end }) => Date.parse(end) - Date.parse(start);

const Booking = Fields
  .refine((b) => length(b) > 0, { path: ["end"], error: "The end must be after the start", when: right("start", "end") })
  .refine((b) => Math.floor(length(b) / HOUR) <= 3, { path: ["end"], error: "At most 3 hours", when: right("start", "end") })
  .refine((b) => b.minPlayers <= b.maxPlayers, {
    path: ["maxPlayers"],
    error: "Not less than minPlayers",
    when: right("minPlayers", "maxPlayers"),
  });

app.get("/bookings", (req, res) => {
  res.json(bookings);
});

app.post("/bookings", (req, res) => {
  const sent = Booking.safeParse(req.body ?? {});
  if (!sent.success) {
    const errors = sent.error.issues.map((issue) => ({ field: issue.path[0], message: issue.message }));
    return res.status(400).json({ errors });
  }
  const { start, end } = sent.data;
  const booking = {
    id: bookings.length + 1,
    ...sent.data,
    start: new Date(start).toISOString(),
    end: new Date(end).toISOString(),
  };
  bookings.push(booking);
  res.status(201).json(booking);
});

app.listen(process.env.PORT, () => console.log("The ground office is open"));
