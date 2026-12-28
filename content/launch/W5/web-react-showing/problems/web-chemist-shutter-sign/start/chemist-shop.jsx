import { useState } from "react";
import ShutterSign from "./shutter-sign";

// Given. A button chooses a moment; look only at the <ShutterSign … /> line.
const moments = [
  { name: "Monday 11 am", sky: "day", open: true, opensAt: "8 am", closesAt: "10 pm" },
  { name: "Monday 11 pm", sky: "night", open: false, opensAt: "8 am", closesAt: "10 pm" },
  { name: "Sunday 7 am", sky: "day", open: false, opensAt: "9 am", closesAt: "2 pm" },
  { name: "Sunday 1 pm", sky: "day", open: true, opensAt: "9 am", closesAt: "2 pm" },
];

export default function ChemistShop() {
  const [now, setNow] = useState(moments[1]);

  return (
    <div className={`street ${now.sky}`}>
      <div className="moments">
        {moments.map((moment) => (
          <button key={moment.name} type="button" aria-pressed={moment === now} onClick={() => setNow(moment)}>{moment.name}</button>
        ))}
      </div>
      <div className="shop">
        <header className="board">
          <span className="cross" aria-hidden="true" />
          <h1>Arogya Chemist</h1>
        </header>
        <div className={now.open ? "front up" : "front down"}>
          <Bottles />
          <div className="shutter" aria-hidden="true" />
          <div className="cords">
            <ShutterSign open={now.open} opensAt={now.opensAt} closesAt={now.closesAt} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Bottles() {
  return (
    <svg className="bottles" width="100%" height="100%" aria-hidden="true">
      <pattern id="row" width="176" height="104" patternUnits="userSpaceOnUse">
        <rect y="92" width="176" height="7" fill="#8fb9b4" />
        <path d="M14 92V48q0-6 6-8V30h14v10q6 2 6 8v44z" fill="#b4642b" />
        <path d="M18 24h18v7H18zM14 60h26v18H14z" fill="#fff" />
        <path d="M52 56h34v36H52z" fill="#f4b63f" /><path d="M52 66h34v8H52z" fill="#fff" />
        <path d="M98 92V52q0-5 5-5h20q5 0 5 5v40z" fill="#3f8f7a" /><path d="M101 37h24v10h-24z" fill="#1f4f4a" /><path d="M98 62h30v16H98z" fill="#eaf6f2" />
        <path d="M140 72h28v20h-28z" fill="#d9574a" /><path d="M140 50h28v20h-28z" fill="#5b86c4" /><path d="M150 54h8v12h-8zM150 76h8v12h-8z" fill="#fff" />
      </pattern>
      <rect width="100%" height="100%" fill="url(#row)" />
    </svg>
  );
}
