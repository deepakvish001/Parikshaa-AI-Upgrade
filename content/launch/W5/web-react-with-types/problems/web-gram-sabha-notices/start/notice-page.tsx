import { useState } from "react";
import Notice from "./notice";

/** Counted by the panchayat each week. */
const homesWithoutTap = 0;

export default function NoticePage() {
  const [week, setWeek] = useState("this");
  return (
    <>
      <h1>Notices of Pipalgaon</h1>
      <p className="intro">What the gram panchayat wants everyone to know.</p>
      <label className="week">
        Week
        <select value={week} onChange={(event) => setWeek(event.target.value)}>
          <option value="this">This week</option>
          <option value="next">Next week</option>
        </select>
      </label>

      {week === "this" ? (
        <div className="board">
          <Notice title="Gram sabha on Sunday" kind="meeting">
            <p>10 am, under the neem tree.</p>
            <p>The new road is to be decided.</p>
          </Notice>
          <Notice title="Eye camp" kind="camp" seats={12}>
            At the school, from 9 am.
          </Notice>
          <Notice title="No water on Tuesday" kind="water" />
        </div>
      ) : (
        <div className="board">
          <Notice title="Sewing class" kind="camp" seats={0}>
            The next class starts in May.
          </Notice>
          <Notice title="Homes still without a tap" kind="water">
            {homesWithoutTap}
          </Notice>
          <Notice title="Ward meeting" kind="meeting" seats={40}>
            <p>Please bring:</p>
            <ul>
              <li>your ration card</li>
              <li>last year's receipt</li>
            </ul>
          </Notice>
        </div>
      )}
    </>
  );
}
