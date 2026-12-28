import { bookings } from "./bookings";

/** What the page answers to the text typed in the field. */
export function seatText(typed: string): string {
  const booking = bookings.find((one) => one.card === typed);
  // Not every card has a seat.
  return `${booking.name}: floor ${booking.floor}, seat ${booking.seat}`;
}
