import express from "express";
import { createBooking } from "./booking.js";
import { store } from "./store.js";

const booking = createBooking(store);

const app = express();
app.use(express.json());

app.get("/trips/:id", async (req, res) => {
  const trip = await store.readTrip(req.params.id);
  if (!trip) return res.status(404).json({ error: "No such trip" });
  res.json(trip);
});

app.post("/trips/:id/bookings", async (req, res) => {
  const { name, phone, seats } = req.body ?? {};
  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ error: "Who is travelling?" });
  }
  if (typeof phone !== "string" || !/^[6-9]\d{9}$/.test(phone)) {
    return res.status(400).json({ error: "The phone number needs 10 digits" });
  }
  if (!Number.isInteger(seats) || seats < 1 || seats > 6) {
    return res.status(400).json({ error: "One booking is for 1 to 6 seats" });
  }

  const made = await booking.book(req.params.id, { name: name.trim(), phone, seats });
  res.status(201).location(`/bookings/${made.id}`).json(shown(made));
});

app.get("/bookings/:id", async (req, res) => {
  const found = await store.readBooking(Number(req.params.id));
  if (!found) return res.status(404).json({ error: "No such booking" });
  res.json(shown(found));
});

app.delete("/bookings/:id", async (req, res) => {
  await booking.cancel(Number(req.params.id));
  res.status(204).end();
});

// Nobody reads a whole phone number in an answer.
function shown(made) {
  const { phone } = made;
  return { ...made, phone: `${phone.slice(0, 2)}xxxxxx${phone.slice(-2)}` };
}

// What each refusal of the service is in HTTP
app.use((err, req, res, next) => {
  switch (err.code) {
    case "NO_TRIP":
      return res.status(404).json({ error: "No such trip" });
    case "NO_BOOKING":
      return res.status(404).json({ error: "No such booking" });
    case "NOT_ENOUGH_SEATS":
      return res.status(409).json({ error: "Not enough seats", seatsLeft: err.seatsLeft });
  }
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Night buses are on sale"));
