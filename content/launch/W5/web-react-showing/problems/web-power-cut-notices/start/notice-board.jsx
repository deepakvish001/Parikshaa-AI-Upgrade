import { useState } from "react";
import Notice from "./notice";

// Given. The buttons choose the area; look only at the <Notice … /> lines.
export default function NoticeBoard() {
  const [area, setArea] = useState("Rampur");

  return (
    <>
      <header className="top">
        <h1>Electricity office</h1>
        <p>Notices for your area</p>
        <div className="areas">
          {["Rampur", "Lake Road", "Old Market"].map((name) => (
            <button key={name} type="button" aria-pressed={area === name} onClick={() => setArea(name)}>{name}</button>
          ))}
        </div>
      </header>
      {area === "Rampur" && (
        <div className="wire">
          <Notice kind="cut" text="Shivaji Road, today from 2 pm to 5 pm. A tree lies on the line." urgent={true} />
          <Notice kind="repair" text="Our team works on the pole in Temple Lane until noon." urgent={false} />
          <Notice kind="back" text="Station Road has power again since 9:40 am." urgent={false} />
        </div>
      )}
      {area === "Lake Road" && (
        <div className="wire">
          <Notice kind="camp" text="Pay your bill at the school, Sunday from 10 am to 1 pm." urgent={false} />
          <Notice kind="repair" text="A wire hangs low near the boat club. Keep away from it." urgent={true} />
          <Notice kind="cut" text="Lake Road, Friday from 6 am to 7 am. New wires go up." urgent={false} />
        </div>
      )}
      {area === "Old Market" && (
        <div className="wire">
          <Notice kind="back" text="Cloth Market has power for one hour. Fill your tanks now." urgent={true} />
          <Notice kind="meter" text="Old meters are changed today. One person must be at home." urgent={true} />
        </div>
      )}
    </>
  );
}
