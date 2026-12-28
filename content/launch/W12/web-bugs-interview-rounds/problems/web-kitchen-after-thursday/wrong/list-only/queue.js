const card = ({ token, name, people }) => ({ token, name, people });

// Who is waiting and who has been called, each in turn.
export function queueOf(sitting) {
  const inTurn = [...sitting.bookings].sort((a, b) => a.token - b.token);
  const waiting = inTurn.filter((booking) => !booking.called).map(card);
  const called = inTurn.filter((booking) => booking.called).map(card);
  return { waiting, called };
}

// Calls groups in turn while they fit into the free seats. Nobody is passed over.
export function callNext(sitting, seats) {
  const called = [];
  let free = seats;
  for (const booking of sitting.bookings) {
    if (booking.called) continue;
    if (booking.people > free) break;
    booking.called = true;
    free -= booking.people;
    called.push(card(booking));
  }
  return called;
}
