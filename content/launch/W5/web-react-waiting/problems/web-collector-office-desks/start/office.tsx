import { useState } from "react";
import Desk from "./desk";
import { desks, districts, type District } from "./server";

export default function Office() {
  const [district, setDistrict] = useState<District>("Devgaon");

  return (
    <>
      <div className="top">
        <div>
          <h1>Collector's office</h1>
          <p>Papers that wait for a signature</p>
        </div>
        <label>
          District
          <select value={district} onChange={(event) => setDistrict(event.target.value as District)}>
            {districts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <div className="desks">
        {desks.map((desk) => <Desk key={desk.id} desk={desk} district={district} />)}
      </div>
    </>
  );
}
