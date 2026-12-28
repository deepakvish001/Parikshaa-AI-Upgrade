export default function Filters({ filters, onChange }) {
  return (
    <div className="filters" role="group" aria-label="Filters">
      <label>
        Name
        <input type="search" value={filters.search} onChange={(event) => onChange({ ...filters, search: event.target.value })} />
      </label>
      <label>
        Side
        <select value={filters.side} onChange={(event) => onChange({ ...filters, side: event.target.value })}>
          <option>All</option>
          <option>Bride</option>
          <option>Groom</option>
        </select>
      </label>
      <label className="only">
        <input type="checkbox" checked={filters.onlyOpen} onChange={(event) => onChange({ ...filters, onlyOpen: event.target.checked })} />
        Only not thanked yet
      </label>
    </div>
  );
}
