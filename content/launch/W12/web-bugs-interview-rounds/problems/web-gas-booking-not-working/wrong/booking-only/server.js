import express from "express";
import { book, cancel, findBooking, openBooking } from "./bookings.js";
import { findConnection, roundOf } from "./connections.js";
import { bookingForm, connectionForm } from "./forms.js";
import { logRequests } from "./log.js";

const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(logRequests);

// Reads a form and finds the connection it speaks of; `req.form` and `req.connection` are for the route.
const withConnection = (readForm) => (req, res, next) => {
  req.form = readForm(req.body ?? {});
  if (req.form.error) return res.status(400).json({ error: req.form.error });
  req.connection = findConnection(req.form);
  if (!req.connection) return res.status(404).json({ error: "No connection with this number and phone" });
  next();
};

app.post("/api/connection", withConnection(connectionForm), (req, res) => {
  const { consumerNo, name, area, size, price } = req.connection;
  res.json({ consumerNo, name, area, size, price, round: roundOf(area), booking: openBooking(consumerNo) ?? null });
});

app.post("/api/bookings", withConnection((body) => {
  const who = connectionForm(body);
  const sent = bookingForm({ cylinders: body.cylinders, consumerNo: 1, phone: "0000000000" });
  return who.error ? who : sent.error ? sent : { ...who, cylinders: sent.cylinders };
}), (req, res) => {
  const open = openBooking(req.connection.consumerNo);
  if (open) return res.status(409).json({ error: "A cylinder is booked already", id: open.id });
  res.status(201).json(book(req.connection, req.form.cylinders));
});

app.post("/api/bookings/:id/cancel", withConnection(bookingForm), (req, res) => {
  const booking = findBooking(req.params.id);
  if (booking?.consumerNo !== req.connection.consumerNo) return res.status(404).json({ error: "No such booking" });
  if (booking.status !== "booked") return res.status(409).json({ error: `This booking is ${booking.status}` });
  res.json(cancel(booking));
});

app.listen(process.env.PORT, () => console.log("Annapurna Gas is open"));
