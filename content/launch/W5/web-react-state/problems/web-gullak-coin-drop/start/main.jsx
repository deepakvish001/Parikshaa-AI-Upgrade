import { useState } from "react";
import { createRoot } from "react-dom/client";
import { shake } from "./fall";
import Gullak from "./gullak";

function Shelf() {
  const [mine, setMine] = useState(true);

  function change() {
    shake();
    setMine(!mine);
  }

  return (
    <>
      {mine ? <Gullak key="mine" savedRupees={0} savedCoins={0} /> : <Gullak key="dadi" savedRupees={120} savedCoins={31} />}
      <div className="after">
        <button type="button" className="shake" onClick={shake}>Shake the gullak</button>
        <button type="button" className="other" onClick={change}>{mine ? "Take Dadi's gullak" : "Take my gullak"}</button>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Shelf />);
