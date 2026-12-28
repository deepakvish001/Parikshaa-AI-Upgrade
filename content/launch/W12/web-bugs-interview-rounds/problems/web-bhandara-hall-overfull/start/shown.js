// What the page is sent.

export const sittingShown = ({ _id: id, day, at, seats, taken }) => ({ id, day, at, seats, taken, left: Math.max(0, seats - taken) });

export const bookingShown = ({ _id: token, sitting, name, phone, seats, status }) => ({ token, sitting, name, phone, seats, status });

export function kitchenList(booked) {
  return {
    plates: booked.reduce((sum, booking) => sum + booking.seats, 0),
    tokens: booked.map(({ _id: token, name, seats }) => ({ token, name, seats })),
  };
}
