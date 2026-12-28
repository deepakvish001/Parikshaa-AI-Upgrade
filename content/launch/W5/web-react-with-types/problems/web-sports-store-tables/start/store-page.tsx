import { useState } from "react";
import ListTable from "./list-table";
import { houses, loans, players, shortDay, type Loan } from "./store";

export default function StorePage() {
  const [asked, setAsked] = useState<Loan | null>(null);
  const [house, setHouse] = useState("");
  const shown = players.filter((player) => house === "" || player.house === house);

  return (
    <>
      <h1>Sports store</h1>
      <p className="intro">What is lent, and who plays in the school team.</p>

      <section id="lent" aria-label="Things lent">
        <ListTable
          caption="Things lent"
          rows={loans}
          rowKey={(loan) => loan.id}
          columns={[
            { head: "Thing", field: "thing" },
            { head: "Who", field: "who" },
            { head: "Count", field: "count" },
            { head: "Since", show: (loan) => <time dateTime={loan.since}>{shortDay(loan.since)}</time> },
            { head: "Seen", show: (loan) => <input type="checkbox" aria-label={`Seen with ${loan.who}`} /> },
          ]}
          onChoose={(loan) => setAsked(loan)}
          empty="Everything is back in the store."
        />
        <p className="ask" role="status">
          {asked === null ? "Press a thing to ask for it." : `${asked.who}, please bring back: ${asked.thing}, ${asked.count}.`}
        </p>
      </section>

      <section id="team" aria-label="Players">
        <label className="filter">
          House
          <select value={house} onChange={(e) => setHouse(e.target.value)}>
            <option value="">All houses</option>
            {houses.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <ListTable
          caption="Players"
          rows={shown}
          rowKey={(player) => player.shirt}
          columns={[
            { head: "Player", field: "name" },
            { head: "House", field: "house" },
            { head: "Matches", field: "matches" },
            { head: "Average", field: "average" },
          ]}
          empty="No player of this house yet."
        />
      </section>
    </>
  );
}
