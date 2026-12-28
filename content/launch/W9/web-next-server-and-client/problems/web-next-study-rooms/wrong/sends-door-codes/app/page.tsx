import { RoomFinder } from "@/components/room-finder";
import { getRooms } from "@/lib/rooms";

export default async function Page() {
  const rooms = await getRooms();
  return (
    <main>
      <h1>Study rooms</h1>
      <RoomFinder rooms={rooms} />
    </main>
  );
}
