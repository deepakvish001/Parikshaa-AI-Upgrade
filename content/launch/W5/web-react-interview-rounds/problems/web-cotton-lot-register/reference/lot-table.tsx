import type { Lot } from "./lots";
import TickBox from "./tick-box";

export type Column = "village" | "bales" | "rate";
export interface Sort {
  column: Column;
  down: boolean;
}

interface Props {
  lots: readonly Lot[];
  sort: Sort | null;
  ticked: ReadonlySet<number>;
  onSort: (column: Column) => void;
  onTick: (lots: readonly Lot[], on: boolean) => void;
}

export default function LotTable({ lots, sort, ticked, onSort, onTick }: Props) {
  const here = lots.filter((lot) => ticked.has(lot.no)).length;
  const all = here > 0 && here === lots.length;

  const head = (column: Column, name: string) => (
    <th aria-sort={sort?.column !== column ? undefined : sort.down ? "descending" : "ascending"}>
      <button type="button" className="sort" onClick={() => onSort(column)}>{name}</button>
    </th>
  );

  return (
    <table>
      <thead>
        <tr>
          <th className="pick">
            <TickBox name="This page" ticked={here > 0 && !all ? "mixed" : all} onPress={() => onTick(lots, !all)} />
          </th>
          <th>Lot</th>
          <th>Farmer</th>
          {head("village", "Village")}
          <th>Grade</th>
          {head("bales", "Bales")}
          {head("rate", "Rate")}
          <th>State</th>
        </tr>
      </thead>
      <tbody>
        {lots.map((lot) => (
          <tr key={lot.no} className="lot">
            <td className="pick">
              <TickBox name={`Lot ${lot.no}`} ticked={ticked.has(lot.no)} onPress={() => onTick([lot], !ticked.has(lot.no))} />
            </td>
            <td className="no">{lot.no}</td>
            <td className="farmer">{lot.farmer}</td>
            <td className="village">{lot.village}</td>
            <td className="grade">{lot.grade}</td>
            <td className="bales">{lot.bales}</td>
            <td className="rate">₹{lot.rate.toLocaleString("en-IN")}</td>
            <td className="state">{lot.sold ? "Sold" : "Unsold"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
