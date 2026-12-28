import { RoomFinder } from "@/components/room-finder";
import { getRooms } from "@/lib/rooms";

export default async function Page() {
  const rooms = await getRooms();
  const cards = rooms.map(({ name, floor, seats, free }) => ({ name, floor, seats, free }));
  return (
    <main>
      <h1>Study rooms</h1>
      <RoomFinder rooms={cards} />
    </main>
  );
}
