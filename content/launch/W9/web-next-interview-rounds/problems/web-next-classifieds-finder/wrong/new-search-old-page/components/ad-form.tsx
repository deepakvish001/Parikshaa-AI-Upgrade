import { Fragment } from "react";
import Form from "next/form";
import { wards } from "@/lib/ads";

export function AdForm({ q, ward, sort, page }: { q: string; ward: string; sort: string; page: number }) {
  return (
    <Form className="finder" action="/ads">
      {/* A new key for new values: a field reads defaultValue only when it is made. */}
      <Fragment key={JSON.stringify([q, ward, sort])}>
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
      </Fragment>
      <input type="hidden" name="page" value={page} />
      <button>Show ads</button>
    </Form>
  );
}
