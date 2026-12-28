/** What the guest house knows about one room. */
export type Room = {
  name: string;
};

/** The small line under the name: beds and bath. */
export function details(room: Room): string {
  return `${room.beds} beds, bath shared`;
}

/** What the room costs for all the nights, in rupees. */
export function total(room: Room, nights: number): number {
  return room.rent;
}
