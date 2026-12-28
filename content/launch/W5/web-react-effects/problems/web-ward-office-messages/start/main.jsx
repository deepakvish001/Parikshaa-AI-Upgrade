import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./browser-tab";
import { later, today } from "./messages";
import WardInbox from "./ward-inbox";

function Office() {
  const [arrived, setArrived] = useState(0);
  const messages = [...later.slice(0, arrived).reverse(), ...today];

  return (
    <>
      <WardInbox messages={messages} />
      <p className="post">
        <button type="button" disabled={arrived === later.length} onClick={() => setArrived(arrived + 1)}>A new message comes in</button>
      </p>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Office />);
