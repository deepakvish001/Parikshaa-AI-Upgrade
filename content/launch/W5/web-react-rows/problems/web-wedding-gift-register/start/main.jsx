import { useState } from "react";
import { createRoot } from "react-dom/client";
import GiftRegister from "./gift-register";

const written = [
  { id: 103, guest: "Nani", what: "Silk saree" },
  { id: 102, guest: "Joshi uncle", what: "Wall clock" },
  { id: 101, guest: "Sharma family", what: "Silver coin" },
];
const atTheGate = [
  { id: 104, guest: "Sharma family", what: "Pressure cooker" },
  { id: 105, guest: "Office friends", what: "Wall clock" },
  { id: 106, guest: "Sharma family", what: "Silver coin" },
];

function Page() {
  const [gifts, setGifts] = useState(written);
  const [waiting, setWaiting] = useState(atTheGate);
  const [turned, setTurned] = useState(false);

  function writeNext() {
    setGifts([waiting[0], ...gifts]);
    setWaiting(waiting.slice(1));
  }

  return (
    <>
      <div className="actions">
        <button type="button" disabled={waiting.length === 0} onClick={writeNext}>Next gift</button>
        <button type="button" onClick={() => setTurned(!turned)}>Turn the list</button>
      </div>
      <GiftRegister gifts={turned ? [...gifts].reverse() : gifts} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Page />);
