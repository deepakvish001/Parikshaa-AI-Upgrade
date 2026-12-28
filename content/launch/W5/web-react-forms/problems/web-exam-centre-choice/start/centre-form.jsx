import { centres, cities } from "./centres";

export default function CentreForm() {
  // Your code: let each choice decide what the next one may be.

  return (
    <form className="choice">
      <div className="fields">
        <div className="field">
          <label htmlFor="city">City</label>
          <select id="city">
            <option value="">Choose a city</option>
            {cities.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="centre">Centre</label>
          <select id="centre">
            <option value="">Choose a centre</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="shift">Shift</label>
          <select id="shift">
            <option value="">Choose a shift</option>
          </select>
        </div>
      </div>
      <div className="slip" aria-live="polite">
        <p className="slip-title">Your exam</p>
        <p className="slip-line" id="choice">Choose a city</p>
      </div>
    </form>
  );
}
