export interface Booking {
  id: number;
  name: string;
  time: string;
}

const shared = globalThis as typeof globalThis & { campBookings?: Booking[] };
const bookings: Booking[] = (shared.campBookings ??= [
  { id: 1, name: "Harpreet Gill", time: "10:00" },
  { id: 2, name: "Sunita Pawar", time: "10:30" },
]);

export async function listBookings(): Promise<Booking[]> {
  return [...bookings];
}

export async function addBooking(name: string, time: string): Promise<void> {
  bookings.push({ id: bookings.length + 1, name, time });
}
