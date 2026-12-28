import { memo, useState } from "react";
import type { SubmitEvent } from "react";
import { AuctionProvider, useCalls, useLots } from "./auction";
import { useDrawCount } from "./bench";
import { buyers, firstLots, leastBid, rupees } from "./lots";
import type { Lot } from "./lots";

export default function Harbour() {
  const [rung, setRung] = useState(0);
  useDrawCount("Page");
  return (
    <>
      <header className="top">
        <h1>Harbour auction</h1>
        <p id="rung">Bell rung {rung} {rung === 1 ? "time" : "times"}</p>
        <button type="button" onClick={() => setRung(rung + 1)}>Ring the bell</button>
      </header>
      <AuctionProvider>
        <main>
          <Board />
          <div className="desk">
            <Controls />
            <Total />
          </div>
        </main>
      </AuctionProvider>
    </>
  );
}

// memo: a part is drawn again only when something that it reads has changed.
const Board = memo(function Board() {
  const lots = useLots();
  useDrawCount("Board");
  return (
    <section className="board">
      <h2>Bid board</h2>
      <ul>
        {lots.map((lot) => (
          <li key={lot.id} className={lot.closed ? "lot closed" : "lot"}>
            <h3>{lot.name} <small>{lot.weight}</small></h3>
            <p className="price" id={`price-${lot.id}`}>{lot.price === null ? "No bid yet" : rupees(lot.price)}</p>
            <p className="line" id={`line-${lot.id}`}>{lineOf(lot)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
});

function lineOf(lot: Lot): string {
  if (lot.closed) return lot.bidder ? `Sold to ${lot.bidder}` : "Not sold";
  const next = `next from ${rupees(leastBid(lot))}`;
  return lot.bidder ? `${lot.bidder} leads, ${next}` : next;
}

const Total = memo(function Total() {
  const lots = useLots();
  useDrawCount("Total");
  const sold = lots.reduce((sum, lot) => sum + (lot.closed ? lot.price ?? 0 : 0), 0);
  return (
    <section className="total">
      <h2>Sold today</h2>
      <p id="sold">{rupees(sold)}</p>
      <p id="open">Open lots: {lots.filter((lot) => !lot.closed).length}</p>
    </section>
  );
});

const Controls = memo(function Controls() {
  const { bid, close } = useCalls();
  useDrawCount("Controls");

  function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    bid(String(form.get("lot")), String(form.get("buyer")), Number(form.get("rupees")));
  }

  return (
    <form className="controls" onSubmit={send}>
      <h2>Auctioneer</h2>
      <label>Lot
        <select name="lot">{firstLots.map((lot) => <option key={lot.id} value={lot.id}>{lot.name}</option>)}</select>
      </label>
      <label>Buyer
        <select name="buyer">{buyers.map((name) => <option key={name}>{name}</option>)}</select>
      </label>
      <label>Bid in rupees
        <input name="rupees" type="number" min="1" required defaultValue="3000" />
      </label>
      <div className="buttons">
        <button type="submit">Send the bid</button>
        <button type="button" className="quiet" onClick={(event) => close(String(new FormData(event.currentTarget.form!).get("lot")))}>Close the lot</button>
      </div>
    </form>
  );
});
