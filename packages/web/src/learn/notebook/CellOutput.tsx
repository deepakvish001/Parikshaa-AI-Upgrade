import { Fragment } from "react";
import type { Output } from "./outputs.ts";

/** What a cell made, drawn by the page from plain data (outputs.ts): never the learner's own HTML. */
export function CellOutput({ output, title }: { readonly output: Output; readonly title: string }) {
  switch (output.kind) {
    case "text":
    case "value":
      return (
        <pre className={output.kind === "text" && output.error ? "nb-text nb-warn" : "nb-text"} tabIndex={0} role="group" aria-label={`Output of ${title}`} data-content>
          {output.text}
        </pre>
      );
    case "cut":
      return <p className="nb-note">It printed too much: the rest is not shown.</p>;
    case "chart":
      return (
        <div className="nb-chart">
          <img src={`data:image/png;base64,${output.png}`} alt={output.title === "" ? "Chart without a title" : `Chart: ${output.title}`} />
        </div>
      );
    case "table":
      return <Table table={output} title={title} />;
    case "error":
      return (
        <div className="nb-error" role="alert">
          <p data-content>
            <b>{output.name}</b>
            {output.text === "" ? null : `: ${output.text}`}
          </p>
          {output.where.length > 1 ? (
            <ol>
              {output.where.map(([cell, line, code], i) => (
                <li key={i}>
                  {`Run ${cell}, line ${line}: `}
                  <code>{code}</code>
                </li>
              ))}
            </ol>
          ) : output.line === null ? null : (
            <p className="nb-where">{`Line ${output.line} of this cell.`}</p>
          )}
        </div>
      );
  }
}

function Table({ table, title }: { readonly table: Extract<Output, { kind: "table" }>; readonly title: string }) {
  const { columns, number, index, rows, of, gapRow, gapColumn } = table;
  const dots = <span aria-hidden="true">…</span>;
  return (
    <>
      <div className="nb-table" tabIndex={0} role="group" aria-label={`Table from ${title}`}>
        <table data-content>
          <thead>
            <tr>
              <td />
              {columns.map((c, i) => (
                <Fragment key={i}>
                  {i === gapColumn ? <td>{dots}</td> : null}
                  <th scope="col" className={number[i] ? "nb-num" : undefined}>
                    {c}
                  </th>
                </Fragment>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <Fragment key={r}>
                {r === gapRow ? (
                  <tr className="nb-gap">
                    <td colSpan={columns.length + (gapColumn === null ? 1 : 2)}>{dots}</td>
                  </tr>
                ) : null}
                <tr>
                  <th scope="row">{index[r]}</th>
                  {row.map((cell, i) => (
                    <Fragment key={i}>
                      {i === gapColumn ? <td>{dots}</td> : null}
                      <td className={`${number[i] ? "nb-num" : ""}${cell === "NaN" || cell === "NaT" ? " nb-none" : ""}`.trim() || undefined}>{cell}</td>
                    </Fragment>
                  ))}
                </tr>
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
      <p className="nb-of">{`${of[0].toLocaleString("en-IN")} ${of[0] === 1 ? "row" : "rows"} × ${of[1].toLocaleString("en-IN")} ${of[1] === 1 ? "column" : "columns"}`}</p>
    </>
  );
}
