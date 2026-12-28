import { useState } from "react";
import type { ReactNode } from "react";
import Room from "./room";

export function OldFort() {
  return (
    <Room name="Fort museum" closes="6:00 pm">
      <p className="note">Tickets at the main gate.</p>
      <Room name="East wing">
        <Room name="Coin hall" closes="4:30 pm">
          <Floor label="Upstairs">
            <Room name="Copper coins" />
          </Floor>
        </Room>
        <Room name="Map gallery" />
      </Room>
      <Room name="West wing" />
    </Room>
  );
}

export function HillFort() {
  return (
    <Room name="Hill fort">
      <Room name="Royal house" closes="5:00 pm">
        <Room name="First court">
          <Room name="Audience hall">
            <Room name="Mirror passage" closes="3:00 pm">
              <Room name="Lamp niche" />
            </Room>
            <Room name="Music room" />
          </Room>
        </Room>
      </Room>
      <Cellar />
    </Room>
  );
}

/** Not a room: only a line drawn around some of them. */
function Floor({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="floor">
      <p className="floor-label">{label}</p>
      {children}
    </div>
  );
}

function Cellar() {
  const [open, setOpen] = useState(false);
  if (!open) return <button type="button" className="open" onClick={() => setOpen(true)}>Open the cellar</button>;
  return (
    <Room name="Cellar">
      <Room name="Grain pits" />
    </Room>
  );
}
