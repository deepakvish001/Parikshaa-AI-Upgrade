export interface Room {
  name: string;
  floor: number;
  seats: number;
  free: boolean;
  // For the library's staff only: it must never reach a reader's browser.
  doorCode: string;
}

const rooms: Room[] = [
  { name: "Ganga", floor: 1, seats: 4, free: true, doorCode: "K-7741" },
  { name: "Kaveri", floor: 1, seats: 8, free: false, doorCode: "K-2093" },
  { name: "Narmada", floor: 2, seats: 6, free: true, doorCode: "K-5518" },
  { name: "Godavari", floor: 3, seats: 10, free: false, doorCode: "K-8860" },
];

export async function getRooms(): Promise<Room[]> {
  return rooms;
}
