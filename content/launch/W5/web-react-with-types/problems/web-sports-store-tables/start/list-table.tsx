import type { Loan } from "./store";

// Written for the loans alone. The players need a table too,
// and not every column is a plain field.
interface ListTableProps {
  caption: string;
  rows: readonly Loan[];
  rowKey: (row: Loan) => string;
  columns: readonly { head: string; field: keyof Loan }[];
  onChoose: (row: Loan) => void;
  empty: string;
}

export default function ListTable({ caption, rows, rowKey, columns }: ListTableProps) {
  return (
    <div className="table-box">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.head}>{column.head}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.head}>{String(row[column.field])}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
