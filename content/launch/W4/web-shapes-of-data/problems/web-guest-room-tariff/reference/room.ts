/** What the guest house knows about one room. */
export type Room = {
  name: string;
  beds: number;
  attachedBath: boolean;
  rent: number;
};

/** The small line under the name: beds and bath. */
export function details(room: Room): string {
  const beds = room.beds === 1 ? "1 bed" : `${room.beds} beds`;
  const bath = room.attachedBath ? "bath attached" : "bath shared";
  return `${beds}, ${bath}`;
}

/** What the room costs for all the nights, in rupees. */
export function total(room: Room, nights: number): number {
  return room.rent * nights;
}
