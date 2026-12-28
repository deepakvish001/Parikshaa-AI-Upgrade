import { useState } from "react";
import ResultSlip from "./result-slip";

// Given. Each token number stands for one person; the last button chooses nobody.
const people = {
  14: { name: "Joseph", came: false },
  15: { name: "Farida", came: true, marks: 17 },
  16: { name: "Suresh", came: true, marks: 9 },
  17: { name: "Meena", came: true, marks: 0 },
  18: { name: "Harpreet", came: true, marks: 12 },
  19: { name: "Tenzin", came: true, marks: 11 },
};

export default function TestOffice() {
  const [token, setToken] = useState("14");
  const candidate = token === null ? null : people[token];

  return (
    <>
      <header className="top">
        <span className="l-plate" aria-hidden="true">L</span>
        <div>
          <h1>Driving test office</h1>
          <p>Press your token number and take your slip.</p>
        </div>
      </header>
      <section className="window">
        <div className="plates">
          {Object.keys(people).map((number) => (
            <button key={number} type="button" aria-pressed={token === number} onClick={() => setToken(number)}>Token {number}</button>
          ))}
        </div>
        <div className="road" />
        <div className="tray"><ResultSlip candidate={candidate} /></div>
        <button className="clear" type="button" onClick={() => setToken(null)}>Clear the tray</button>
      </section>
    </>
  );
}
