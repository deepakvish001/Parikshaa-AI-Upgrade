import { useState } from "react";
import { members, rupees, villages, type Member } from "./members";

type Column = "name" | "litres" | "amount";
type Sort = { by: Column; direction: "ascending" | "descending" };

const columns: readonly { by: Column; title: string }[] = [
  { by: "name", title: "Name" },
  { by: "litres", title: "Litres" },
  { by: "amount", title: "Amount" },
];

const compare = (a: Member, b: Member, by: Column) =>
  by === "name" ? a.name.localeCompare(b.name, "en") : a[by] - b[by];

function inOrder(sort: Sort | null): readonly Member[] {
  if (!sort) return members;
  const sign = sort.direction === "ascending" ? 1 : -1;
  return [...members].sort((a, b) => sign * compare(a, b, sort.by));
}

export default function Payments() {
  const [sort, setSort] = useState<Sort | null>(null);
  const [village, setVillage] = useState("");
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set()); // places in the table
  const [paid, setPaid] = useState<ReadonlySet<string>>(new Set()); // ids

  const rows = inOrder(sort);
  const placeOf = (m: Member) => String(rows.indexOf(m));
  const shown = rows.filter((m) => village === "" || m.village === village);
  const open = shown.filter((m) => !paid.has(m.id)); // shown, and still to pay
  const ticks = open.filter((m) => chosen.has(placeOf(m))).length;
  const all = open.length > 0 && ticks === open.length;

  const toPay = members.filter((m) => chosen.has(placeOf(m))); // hidden ones too
  const total = toPay.reduce((sum, m) => sum + m.amount, 0);

  function sortBy(by: Column) {
    const again = sort?.by === by && sort.direction === "ascending";
    setSort({ by, direction: again ? "descending" : "ascending" });
  }

  function choose(some: readonly Member[], on: boolean) {
    const next = new Set(chosen);
    for (const m of some) {
      if (on) next.add(placeOf(m));
      else next.delete(placeOf(m));
    }
    setChosen(next);
  }

  function pay() {
    setPaid(new Set([...paid, ...toPay.map((m) => m.id)]));
    setChosen(new Set());
  }

  return (
    <>
      <label className="filter">
        Village
        <select value={village} onChange={(e) => setVillage(e.target.value)}>
          <option value="">All villages</option>
          {villages.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>

      <table>
        <caption>Milk of December</caption>
        <thead>
          <tr>
            <th scope="col" className="box">
              <label className="tick">
                <input
                  type="checkbox"
                  aria-label="Choose all shown"
                  checked={all}
                  disabled={open.length === 0}
                  ref={(box) => {
                    if (box) box.indeterminate = ticks > 0 && !all;
                  }}
                  onChange={() => choose(open, !all)}
                />
              </label>
            </th>
            {columns.map(({ by, title }) => (
              <th
                key={by}
                scope="col"
                className={by === "name" ? undefined : "num"}
                aria-sort={sort?.by === by ? sort.direction : undefined}
              >
                <button type="button" onClick={() => sortBy(by)}>{title}</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((member) => (
            <tr key={member.id} className={paid.has(member.id) ? "paid" : undefined}>
              <td className="box">
                <label className="tick">
                  <input
                    type="checkbox"
                    aria-label={`${member.name}, ${member.village}`}
                    checked={chosen.has(placeOf(member))}
                    disabled={paid.has(member.id)}
                    onChange={(e) => choose([member], e.target.checked)}
                  />
                </label>
              </td>
              <th scope="row">
                {member.name} <span className="village">{member.village}</span>
              </th>
              <td className="num">{member.litres}</td>
              <td className="num">
                {rupees(member.amount)}
                {paid.has(member.id) && <span className="done">Paid</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pay">
        <p id="sum" role="status">
          {toPay.length === 0
            ? "No one chosen"
            : `${toPay.length} ${toPay.length === 1 ? "member" : "members"} chosen, ${rupees(total)}`}
        </p>
        <button type="button" aria-disabled={toPay.length === 0} onClick={pay}>Pay chosen</button>
      </div>
    </>
  );
}
