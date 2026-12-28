export interface Booking {
  /** The number on the library card, as text. */
  card: string;
  name: string;
  /** 0 is the ground floor. */
  floor: number;
  /** 0 is the seat beside the door. */
  seat: number;
}

export const bookings: Booking[] = [
  { card: "4021", name: "Nida Khan", floor: 2, seat: 14 },
  { card: "4033", name: "Rohan Iyer", floor: 1, seat: 7 },
  { card: "4047", name: "Sunita Oraon", floor: 1, seat: 0 },
  { card: "4052", name: "Yusuf Mirza", floor: 0, seat: 3 },
];
