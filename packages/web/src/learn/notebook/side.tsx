import type { Variable } from "./outputs.ts";

/** What stands beside a notebook: the variables its cells made, and its table's columns. */
export function Variables({ of }: { readonly of: readonly Variable[] }) {
  if (of.length === 0) return <p className="nb-kept">Run a cell and what it made shows up here.</p>;
  return (
    <dl className="nb-list" data-content>
      {of.map((v) => (
        <div key={v.name}>
          <dt>
            <code>{v.name}</code>
          </dt>
          <dd>
            {v.type}
            {v.shape === "" ? null : <small>{v.shape}</small>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function DataList({ columns, note, lang }: { readonly columns: readonly (readonly [name: string, what: string])[]; readonly note: string; readonly lang?: string | undefined }) {
  return (
    <div lang={lang}>
      <dl className="nb-list">
        {columns.map(([name, what]) => (
          <div key={name}>
            <dt>
              <code>{name}</code>
            </dt>
            <dd>{what}</dd>
          </div>
        ))}
      </dl>
      <p className="nb-kept">{note}</p>
    </div>
  );
}
