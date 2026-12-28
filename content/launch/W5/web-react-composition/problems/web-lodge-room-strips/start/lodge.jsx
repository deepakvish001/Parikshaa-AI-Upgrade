import { useState } from "react";
import Strip from "./strip";
import { halls, rooms } from "./tonight";

function BedIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M3 5v14M3 15h18v4M21 15v-2a4 4 0 0 0-4-4h-6v6M7 11.5h.01" />
    </svg>
  );
}

export default function Lodge() {
  const [prices, setPrices] = useState(true);
  const [booked, setBooked] = useState(false);

  function endOf(room) {
    if (!room.free) return prices && room.price;
    if (booked) return "Booked for you";
    return <button type="button" onClick={() => setBooked(true)}>Book room {room.no}</button>;
  }

  return (
    <>
      <label className="prices">
        <input type="checkbox" checked={prices} onChange={(event) => setPrices(event.target.checked)} />
        Show the prices
      </label>

      <div className="lists">
        <section>
          <h2>Rooms</h2>
          <ul id="rooms">
            {rooms.map((room) => (
              <Strip key={room.no} start={<BedIcon />} end={endOf(room)}>
                <strong>Room {room.no}</strong> {room.about}
              </Strip>
            ))}
          </ul>
        </section>

        <section>
          <h2>Halls: floor and free beds</h2>
          <ul id="halls">
            {halls.map((hall) => (
              <Strip key={hall.floor} start={hall.floor} end={hall.beds}>{hall.name}</Strip>
            ))}
          </ul>
        </section>

        <section>
          <h2>Good to know</h2>
          <ul id="notes">
            <Strip>Hot water comes from the kitchen</Strip>
            <Strip end="10 pm">The gate closes</Strip>
          </ul>
        </section>
      </div>
    </>
  );
}
