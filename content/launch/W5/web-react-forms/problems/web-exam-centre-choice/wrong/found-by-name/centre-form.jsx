import { useState } from "react";
import { centres, cities } from "./centres";

export default function CentreForm() {
  const [choice, setChoice] = useState({ city: "", centreName: "", shift: "" });

  // The lists follow from the choice. None of them is kept.
  const { city, shift } = choice;
  const inCity = centres.filter((one) => one.city === city);
  const centre = centres.find((one) => one.name === choice.centreName);
  const shifts = centre ? centre.shifts : [];

  function chooseCity(event) {
    setChoice({ city: event.target.value, centreName: "", shift: "" });
  }

  function chooseCentre(event) {
    const next = centres.find((one) => one.name === event.target.value);
    const keep = next !== undefined && next.shifts.includes(shift);
    setChoice({ city, centreName: event.target.value, shift: keep ? shift : "" });
  }

  let line = `${city}, ${centre?.name}, ${shift} shift`;
  if (!city) line = "Choose a city";
  else if (!centre) line = "Choose a centre";
  else if (!shift) line = "Choose a shift";

  return (
    <form className="choice">
      <div className="fields">
        <div className="field">
          <label htmlFor="city">City</label>
          <select id="city" value={city} onChange={chooseCity}>
            <option value="">Choose a city</option>
            {cities.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="centre">Centre</label>
          <select id="centre" value={choice.centreName} onChange={chooseCentre} disabled={!city}>
            <option value="">Choose a centre</option>
            {inCity.map((one) => <option key={one.id} value={one.name}>{one.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="shift">Shift</label>
          <select id="shift" value={shift} onChange={(event) => setChoice({ ...choice, shift: event.target.value })} disabled={!centre}>
            <option value="">Choose a shift</option>
            {shifts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
      </div>
      <div className="slip" aria-live="polite">
        <p className="slip-title">Your exam</p>
        <p className="slip-line" id="choice">{line}</p>
      </div>
    </form>
  );
}
