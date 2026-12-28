const card = ({ token, name, people }) => ({ token, name, people });

// Who is waiting and who has been called, each in turn.
export function queueOf(sitting) {
  const waiting = [];
  const called = [];
  for (const booking of sitting.bookings) {
    if (booking.called) {
      called.push(card(booking));
    } else {
      waiting.push(card(booking));
    }
  }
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
