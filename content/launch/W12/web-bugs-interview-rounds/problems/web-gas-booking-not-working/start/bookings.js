import { readFileSync } from "node:fs";
import { roundOf } from "./connections.js";

const bookings = JSON.parse(readFileSync("bookings.json", "utf8"));

export const findBooking = (id) => bookings.find((booking) => String(booking.id) === id);
export const openBooking = (consumerNo) => bookings.find((booking) => booking.consumerNo === consumerNo && booking.status === "booked");

export function book(connection, cylinders) {
  const booking = {
    id: Math.max(...bookings.map((other) => other.id)) + 1,
    consumerNo: connection.consumerNo,
    cylinders,
    toPay: cylinders * connection.price,
    round: roundOf(connection.area),
    status: "booked",
  };
  bookings.push(booking);
  return booking;
}

export function cancel(booking) {
  booking.status = "cancelled";
  return booking;
}
