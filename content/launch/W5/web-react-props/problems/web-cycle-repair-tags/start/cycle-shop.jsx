import { useState } from "react";
import RepairTag from "./repair-tag";

// Given. The buttons choose the day; look only at the <RepairTag … /> lines.
export default function CycleShop() {
  const [day, setDay] = useState("today");

  return (
    <>
      <header className="top">
        <div>
          <h1>Bittu cycle repair</h1>
          <p>A tag hangs on every cycle that is ready.</p>
        </div>
        <div className="days">
          <button type="button" aria-pressed={day === "today"} onClick={() => setDay("today")}>Today</button>
          <button type="button" aria-pressed={day === "tomorrow"} onClick={() => setDay("tomorrow")}>Tomorrow</button>
        </div>
      </header>
      {day === "today" ? (
        <div className="board">
          <div className="slot"><RepairTag owner="Rani" work="Puncture" charge={40} /></div>
          <div className="slot"><RepairTag owner="Devika" charge={150} /></div>
          <div className="slot"><RepairTag owner="Imran" work="Brake wires" /></div>
          <div className="slot"><RepairTag owner="Thomas" /></div>
        </div>
      ) : (
        <div className="board">
          <div className="slot"><RepairTag owner="Sunita" work="New chain" charge={0} /></div>
          <div className="slot"><RepairTag owner="Gopal" charge={65} /></div>
          <div className="slot"><RepairTag owner="Zoya" work="Bell" charge={25} /></div>
          <div className="slot"><RepairTag owner="Bala" charge={0} /></div>
        </div>
      )}
    </>
  );
}
