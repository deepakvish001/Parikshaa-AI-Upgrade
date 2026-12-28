import { useState } from "react";
import Package from "./package";
import PackageGroup from "./package-group";

const tripNames = { hill: "Ooty by toy train", fort: "Forts of Jaipur", tea: "Tea hills of Munnar", sea: "Beaches of Kovalam" };
const roomNames = { plain: "Plain room", hill: "Hill view room", sea: "Sea view room" };

export default function Tours() {
  const [trip, setTrip] = useState("hill");
  const [room, setRoom] = useState("plain");
  const [note, setNote] = useState("");

  function chooseRoom(next) {
    if (next === "sea" && trip !== "sea") return setNote("Only Kovalam has a room with a sea view.");
    setRoom(next);
    setNote("");
  }

  function chooseTrip(next) {
    setTrip(next);
    setRoom("plain");
    setNote("");
  }

  return (
    <div className="office">
      <PackageGroup label="Trip" value={trip} onChange={chooseTrip}>
        <Package value="hill" title="Ooty by toy train" hint="2 nights, ₹6,400" />
        <Package value="fort" title="Forts of Jaipur" hint="3 nights, ₹8,900" />
        <div className="far">
          <h3>A long way from here</h3>
          <Package value="tea" title="Tea hills of Munnar" hint="4 nights, ₹11,500" />
          <Package value="snow" title="Snow at Gulmarg" hint="Full till March" disabled />
          <Package value="sea" title="Beaches of Kovalam" hint="5 nights, ₹13,200" />
        </div>
      </PackageGroup>

      <PackageGroup label="Room" value={room} onChange={chooseRoom}>
        <Package value="plain" title="Plain room" hint="Two beds and a fan" />
        <Package value="hill" title="Hill view room" hint="₹400 more a night" />
        <Package value="sea" title="Sea view room" hint="₹700 more a night, Kovalam only" />
      </PackageGroup>

      <div className="plan">
        <p id="plan">{tripNames[trip]}, {roomNames[room]}</p>
        <p id="note" role="status">{note}</p>
        <button type="button" onClick={() => chooseTrip("hill")}>Start again</button>
      </div>
    </div>
  );
}
