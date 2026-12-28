import { wards } from "@/lib/ads";

export function AdForm() {
  return (
    <form className="finder">
      <label>
        Search
        <input type="search" />
      </label>
      <label>
        Ward
        <select>
          <option value="">All wards</option>
          {wards.map((ward) => (
            <option key={ward.slug} value={ward.slug}>
              {ward.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Sort by
        <select>
          <option value="newest">Newest first</option>
          <option value="cheapest">Cheapest first</option>
          <option value="dearest">Dearest first</option>
        </select>
      </label>
      <button>Show ads</button>
    </form>
  );
}
