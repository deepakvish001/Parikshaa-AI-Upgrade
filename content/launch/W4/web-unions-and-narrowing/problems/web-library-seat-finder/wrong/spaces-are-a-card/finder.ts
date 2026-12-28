import { bookings } from "./bookings";

/** What the page answers to the text typed in the field. */
export function seatText(typed: string): string {
  if (typed === "") return "Type a card number";

  const booking = bookings.find((one) => one.card === typed);
  if (!booking) return `No seat booked on card ${typed}`;

  return `${booking.name}: floor ${booking.floor}, seat ${booking.seat}`;
}
