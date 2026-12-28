"use client";

import { useState } from "react";

export interface RoomCard {
  name: string;
  floor: number;
  seats: string;
  free: boolean;
}

export function RoomFinder({ rooms }: { rooms: RoomCard[] }) {
  const [query, setQuery] = useState("");
  const [onlyFree, setOnlyFree] = useState(false);
  const wanted = query.trim().toLowerCase();
  const shown = rooms.filter((room) => room.name.toLowerCase().includes(wanted) && (!onlyFree || room.free));

  return (
    <>
      <p>
        <label>
          Room name <input value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </p>
      <p>
        <label>
          <input type="checkbox" checked={onlyFree} onChange={(event) => setOnlyFree(event.target.checked)} /> Only free rooms
        </label>
      </p>
      {shown.length === 0 ? (
        <p>No room found</p>
      ) : (
        <ul>
          {shown.map((room) => (
            <li key={room.name}>
              {room.name}: floor {room.floor}, {room.seats} seats, {room.free ? "free" : "taken"}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
