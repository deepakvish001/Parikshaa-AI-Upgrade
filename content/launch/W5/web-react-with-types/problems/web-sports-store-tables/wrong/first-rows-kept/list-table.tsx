import { useState, type Key, type ReactNode } from "react";

export type Column<Row> =
  | { head: string; field: keyof Row; show?: never }
  | { head: string; show: (row: Row) => ReactNode; field?: never };

interface ListTableProps<Row> {
  caption: string;
  rows: readonly Row[];
  rowKey: (row: Row) => Key;
  columns: readonly Column<Row>[];
  onChoose?: (row: Row) => void;
  empty: string;
}

/** Numbers as numbers, all else as words. */
const compare = (a: unknown, b: unknown): number =>
  typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b), "en");

function inOrder<Row>(rows: readonly Row[], field: keyof Row, sign: 1 | -1): readonly Row[] {
  return [...rows].sort((a, b) => {
    const [x, y] = [a[field], b[field]];
    if (x === null || y === null) return Number(x === null) - Number(y === null); // last, both ways
    return sign * compare(x, y);
  });
}

function content<Row>(row: Row, column: Column<Row>): ReactNode {
  if (column.show) return column.show(row);
  const value = row[column.field];
  return value === null ? "–" : String(value);
}

export default function ListTable<Row>({ caption, rows, rowKey, columns, onChoose, empty }: ListTableProps<Row>) {
  const [sort, setSort] = useState<{ field: keyof Row; sign: 1 | -1 } | null>(null);
  const [sorted, setSorted] = useState(rows);

  function sortBy(field: keyof Row) {
    const sign = sort?.field === field && sort.sign === 1 ? -1 : 1;
    setSort({ field, sign });
    setSorted(inOrder(rows, field, sign));
  }

  function headCell({ head, field }: Column<Row>) {
    if (field === undefined) return <th key={head} scope="col">{head}</th>;
    const direction = sort?.sign === 1 ? "ascending" : "descending";
    return (
      <th key={head} scope="col" aria-sort={sort?.field === field ? direction : undefined}>
        <button type="button" onClick={() => sortBy(field)}>{head}</button>
      </th>
    );
  }

  if (rows.length === 0) return <p className="empty">{empty}</p>;

  return (
    <div className="table-box">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>{columns.map(headCell)}</tr>
        </thead>
        <tbody>
          {sorted.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column, place) => {
                const inside = content(row, column);
                if (place > 0) return <td key={column.head}>{inside}</td>;
                return (
                  <th key={column.head} scope="row">
                    {onChoose ? <button type="button" onClick={() => onChoose(row)}>{inside}</button> : inside}
                  </th>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
