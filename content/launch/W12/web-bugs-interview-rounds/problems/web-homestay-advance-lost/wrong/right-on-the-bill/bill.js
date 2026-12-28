const DAY = 24 * 60 * 60 * 1000;

export const nightsOf = ({ from, to }) => (Date.parse(to) - Date.parse(from)) / DAY;

/** What the guest still has to pay. Below 0 the guest gets money back. */
export const dueOf = (booking) => nightsOf(booking) * booking.rate - booking.advance - booking.final;

export function billFor(booking, taken) {
  const { _id: id, guest, room, from, to, rate, fromBook = 0 } = booking;
  const sumOf = (kind) => taken.filter((payment) => payment.kind === kind).reduce((sum, payment) => sum + payment.amount, 0);
  const advance = fromBook + sumOf("advance");
  const final = sumOf("final");
  const nights = nightsOf(booking);
  return {
    id, guest, room, from, to, nights, rate,
    total: nights * rate,
    advance,
    final,
    due: dueOf({ ...booking, advance, final }),
    payments: taken.map(({ _id, kind, amount, on }) => ({ id: _id, kind, amount, on })),
  };
}
