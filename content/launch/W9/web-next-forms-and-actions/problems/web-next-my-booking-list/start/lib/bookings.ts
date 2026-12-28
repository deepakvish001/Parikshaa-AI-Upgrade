export interface Booking {
  id: number;
  donor: string;
  when: string;
  /** The blood has been given: this booking is part of the donor's history. */
  given: boolean;
}

const shared = globalThis as typeof globalThis & { myBookings?: Booking[] };
shared.myBookings ??= [
  { id: 1, donor: "Asha", when: "Sunday 10:00", given: false },
  { id: 2, donor: "Ravi", when: "Sunday 10:30", given: false },
  { id: 3, donor: "Asha", when: "Sunday 16:00", given: false },
  { id: 4, donor: "Ravi", when: "1 August", given: true },
];

export async function listBookings(): Promise<Booking[]> {
  return [...shared.myBookings!];
}

export async function findBooking(id: number): Promise<Booking | null> {
  return shared.myBookings!.find((booking) => booking.id === id) ?? null;
}

export async function removeBooking(id: number): Promise<void> {
  shared.myBookings = shared.myBookings!.filter((booking) => booking.id !== id);
}
