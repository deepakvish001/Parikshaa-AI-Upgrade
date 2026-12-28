import Form from "next/form";
import { wards } from "@/lib/ads";

export function AdForm({ q, ward, sort }: { q: string; ward: string; sort: string }) {
  return (
    <Form className="finder" action="/ads">
        <label>
          Search
          <input type="search" name="q" defaultValue={q} />
        </label>
        <label>
          Ward
          <select name="ward" defaultValue={ward}>
            <option value="">All wards</option>
            {wards.map(({ slug, name }) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select name="sort" defaultValue={sort}>
            <option value="newest">Newest first</option>
            <option value="cheapest">Cheapest first</option>
            <option value="dearest">Dearest first</option>
          </select>
        </label>
      <button>Show ads</button>
    </Form>
  );
}
