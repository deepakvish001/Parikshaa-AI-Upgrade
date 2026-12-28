import { useLayoutEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { clearDust } from "./scale";
import Weighbridge from "./weighbridge";

function ZeroKey() {
  useLayoutEffect(clearDust, []);
  return null;
}

function Office() {
  const [out, setOut] = useState(true);
  return (
    <>
      <ZeroKey />
      {out ? <Weighbridge /> : <p className="away">The display is in the cupboard.</p>}
      <button type="button" className="plain" onClick={() => setOut(!out)}>{out ? "Put the display away" : "Bring the display back"}</button>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Office />);
