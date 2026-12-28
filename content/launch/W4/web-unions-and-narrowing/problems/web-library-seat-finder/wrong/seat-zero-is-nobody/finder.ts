import { bookings } from "./bookings";

/** What the page answers to the text typed in the field. */
export function seatText(typed: string): string {
  const card = typed.trim();
  if (card === "") return "Type a card number";

  const booking = bookings.find((one) => one.card === card);
  if (!booking?.seat) return `No seat booked on card ${card}`;

  return `${booking.name}: floor ${booking.floor}, seat ${booking.seat}`;
}
