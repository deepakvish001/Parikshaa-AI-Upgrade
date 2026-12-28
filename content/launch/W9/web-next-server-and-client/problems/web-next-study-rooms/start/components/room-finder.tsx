export interface RoomCard {
  name: string;
  floor: number;
  seats: number;
  free: boolean;
}

export function RoomFinder({ rooms }: { rooms: RoomCard[] }) {
  return <p>{rooms.length} rooms</p>;
}
