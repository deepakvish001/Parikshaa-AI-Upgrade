import LotTable from "./lot-table";
import { lots, villages } from "./lots";

export default function Register() {
  return (
    <>
      <div className="filters">
        <label>
          Village
          <select>
            <option value="">All villages</option>
            {villages.map((village) => <option key={village}>{village}</option>)}
          </select>
        </label>
        <label>
          Farmer
          <input autoComplete="off" />
        </label>
        <label className="only">
          <input type="checkbox" />
          Unsold only
        </label>
        <label>
          Lots a page
          <select defaultValue="10">
            <option>5</option>
            <option>10</option>
            <option>20</option>
          </select>
        </label>
      </div>
      <div className="truck">
        <p id="chosen">Nothing chosen</p>
        <button type="button">Clear the ticks</button>
      </div>
      <LotTable lots={lots.slice(0, 10)} />
      <nav className="pages" aria-label="Pages">
        <button type="button">Previous</button>
        <p id="range">1 to 10 of 47 lots</p>
        <button type="button">Next</button>
      </nav>
    </>
  );
}
