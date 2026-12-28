import { useState } from "react";
import { createRoot } from "react-dom/client";
import { runnersArrive } from "./runner";
import TokenCounter from "./token-counter";

// The boatman's board shows each text that onCall is given, one below the other.
function Ghat() {
  const [calls, setCalls] = useState([]);
  return (
    <div className="ghat">
      <TokenCounter lastToken={40} onCall={(text) => setCalls((before) => [...before, text])} />
      <section className="board">
        <h2>Boatman's board</h2>
        <button type="button" onClick={runnersArrive}>Runner arrives</button>
        {calls.length === 0 && <p className="quiet">Nobody called yet</p>}
        <ul id="board">
          {calls.map((text, place) => <li key={place}>{text}</li>)}
        </ul>
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Ghat />);
