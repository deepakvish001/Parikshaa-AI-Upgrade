import { useState } from "react";
import { createRoot } from "react-dom/client";
import { HillFort, OldFort } from "./plan";

function Plans() {
  const [plan, setPlan] = useState<"old" | "hill">("old");
  return (
    <>
      <header className="top">
        <h1>Museum plans</h1>
        <div className="pick" role="group" aria-label="Plan">
          <button type="button" aria-pressed={plan === "old"} onClick={() => setPlan("old")}>Plan of the old fort</button>
          <button type="button" aria-pressed={plan === "hill"} onClick={() => setPlan("hill")}>Plan of the hill fort</button>
        </div>
      </header>
      <div className="plan">{plan === "old" ? <OldFort /> : <HillFort />}</div>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Plans />);
