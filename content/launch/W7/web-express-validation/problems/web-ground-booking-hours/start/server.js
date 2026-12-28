import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const bookings = [];

// Each field is looked at alone, and the times are any text. What the fields say together is yours.
const Booking = z.object({
  ground: z.string().min(1, "Which ground?"),
  start: z.string("When does it start?"),
  end: z.string("When does it end?"),
  minPlayers: z.int("A whole number of players").min(1, "At least 1 player"),
  maxPlayers: z.int("A whole number of players").min(1, "At least 1 player"),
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
  const booking = { id: bookings.length + 1, ...sent.data };
  bookings.push(booking);
  res.status(201).json(booking);
});

app.listen(process.env.PORT, () => console.log("The ground office is open"));
