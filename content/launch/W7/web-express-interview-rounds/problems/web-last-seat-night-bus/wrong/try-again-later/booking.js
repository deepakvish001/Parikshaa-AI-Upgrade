// The booking service: what may be sold, for how much, and what a cancelled booking gives back.
export function createBooking(store) {
  // While somebody is booking or cancelling, others are told that nothing is free.
  let busy = false;
  async function inTurn(change) {
    if (busy) throw refusal("NOT_ENOUGH_SEATS", { seatsLeft: 0 });
    busy = true;
    try {
      return await change();
    } finally {
      busy = false;
    }
  }

  async function trip(id) {
    const found = await store.readTrip(id);
    if (!found) throw refusal("NO_TRIP");
    return found;
  }

  async function find(id) {
    const found = await store.readBooking(id);
    if (!found) throw refusal("NO_BOOKING");
    return found;
  }

  function book(tripId, { name, phone, seats }) {
    return inTurn(async () => {
      const night = await trip(tripId);
      if (night.seatsLeft < seats) throw refusal("NOT_ENOUGH_SEATS", { seatsLeft: night.seatsLeft });
      await store.writeTrip({ ...night, seatsLeft: night.seatsLeft - seats });
      return store.addBooking({ trip: night.id, name, phone, seats, paise: price(night.farePaise, seats) });
    });
  }

  function cancel(id) {
    return inTurn(async () => {
      const booking = await find(id);
      const night = await trip(booking.trip);
      await store.writeTrip({ ...night, seatsLeft: night.seatsLeft + booking.seats });
      await store.removeBooking(id);
    });
  }

  return { trip, find, book, cancel };
}

// A group of 4 or more pays 10% less.
function price(farePaise, seats) {
  const full = farePaise * seats;
  return seats >= 4 ? Math.round((full * 90) / 100) : full;
}

function refusal(code, more) {
  return Object.assign(new Error(code), { code, ...more });
}
