import { useState } from "react";
import { createRoot } from "react-dom/client";
import AimPanel from "./aim-panel";
import { stars } from "./stars";

// The telescope cannot turn past 20 on any side.
const inside = (place) => Math.max(-20, Math.min(20, place));

function Hut() {
  const [aim, setAim] = useState({ across: 0, up: 0 });

  function moveAim(across, up) {
    setAim((before) => ({ across: inside(before.across + across), up: inside(before.up + up) }));
  }

  return (
    <>
      <AimPanel aim={aim} onMove={moveAim} />
      <h2>Stars tonight</h2>
      <ul className="stars">
        {stars.map((star) => (
          <li key={star.name}>
            {star.name} <span>{`across ${star.across}, up ${star.up}`}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Hut />);

window.addEventListener("scroll", () => {
  document.getElementById("page").textContent = window.scrollY > 0 ? "Page: slid down" : "Page: at the top";
});
