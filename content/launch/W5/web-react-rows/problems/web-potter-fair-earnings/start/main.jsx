import { useState } from "react";
import { createRoot } from "react-dom/client";
import FairEarnings from "./fair-earnings";
import { fair } from "./fair";

function Fair() {
  const [open, setOpen] = useState(fair[0]);

  return (
    <>
      <div className="days" role="group" aria-label="Day">
        {fair.map((one) => (
          <button key={one.day} type="button" aria-pressed={one === open} onClick={() => setOpen(one)}>{one.day}</button>
        ))}
      </div>
      <FairEarnings day={open.day} sales={open.sales} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<Fair />);
