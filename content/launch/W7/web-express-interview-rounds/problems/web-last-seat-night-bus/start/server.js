import express from "express";
import { store } from "./store.js";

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

  const trip = await store.readTrip(req.params.id);
  if (!trip) return res.status(404).json({ error: "No such trip" });
  if (trip.seatsLeft < seats) {
    return res.status(409).json({ error: "Not enough seats", seatsLeft: trip.seatsLeft });
  }

  // A group of 4 or more pays 10% less.
  let paise = trip.farePaise * seats;
  if (seats >= 4) paise = Math.round((paise * 90) / 100);

  trip.seatsLeft -= seats;
  await store.writeTrip(trip);
  const booking = await store.addBooking({ trip: trip.id, name: name.trim(), phone, seats, paise });

  res
    .status(201)
    .location(`/bookings/${booking.id}`)
    .json({ ...booking, phone: `${phone.slice(0, 2)}xxxxxx${phone.slice(-2)}` });
});

app.get("/bookings/:id", async (req, res) => {
  const booking = await store.readBooking(Number(req.params.id));
  if (!booking) return res.status(404).json({ error: "No such booking" });
  const { phone } = booking;
  res.json({ ...booking, phone: `${phone.slice(0, 2)}xxxxxx${phone.slice(-2)}` });
});

app.delete("/bookings/:id", async (req, res) => {
  const booking = await store.readBooking(Number(req.params.id));
  if (!booking) return res.status(404).json({ error: "No such booking" });

  const trip = await store.readTrip(booking.trip);
  trip.seatsLeft += booking.seats;
  await store.writeTrip(trip);
  await store.removeBooking(booking.id);

  res.status(204).end();
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ error: "The body is not JSON" });
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

app.listen(process.env.PORT, () => console.log("Night buses are on sale"));
