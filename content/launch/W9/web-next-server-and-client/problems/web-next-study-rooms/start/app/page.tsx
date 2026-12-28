import { RoomFinder } from "@/components/room-finder";
import { getRooms } from "@/lib/rooms";

export default async function Page() {
  // Read the rooms here, on the server, and hand the finder only what a reader may see.
  return (
    <main>
      <h1>Study rooms</h1>
      <RoomFinder rooms={[]} />
    </main>
  );
}
