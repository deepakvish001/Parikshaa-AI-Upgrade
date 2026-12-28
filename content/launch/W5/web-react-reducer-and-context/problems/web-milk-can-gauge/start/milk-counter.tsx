import { useReducer } from "react";
import { buffaloMilk, cowMilk, type Can } from "./can";
import { nextCan } from "./next-can";

function CanCard({ id, start }: { id: string; start: Can }) {
  // send({ type: … }) calls nextCan with the can of now. What nextCan returns is the new can.
  const [can, send] = useReducer(nextCan, start);
  const whose = `(${can.name.toLowerCase()})`;

  return (
    <section className="can-card">
      <div className="can" aria-hidden="true">
        <div className="can-body">
          <div className="milk" style={{ height: `${(can.litres / can.holds) * 100}%` }} />
        </div>
      </div>
      <h2>{can.name}</h2>
      {can.round && <p className="round" id={`${id}-round`}>{can.round}</p>}
      <p className="litres" id={`${id}-litres`}>{can.litres} L of {can.holds} L</p>
      <p className="sold" id={`${id}-sold`}>Sold today: {can.soldToday} L</p>
      <p className="last" id={`${id}-last`} aria-live="polite">{can.last}</p>
      <div className="actions">
        <button type="button" aria-label={`Pour 5 L ${whose}`} onClick={() => send({ type: "poured", litres: 5 })}>Pour 5 L</button>
        <button type="button" aria-label={`Pour 12 L ${whose}`} onClick={() => send({ type: "poured", litres: 12 })}>Pour 12 L</button>
        <button type="button" aria-label={`Sell 2 L ${whose}`} onClick={() => send({ type: "sold", litres: 2 })}>Sell 2 L</button>
        <button type="button" aria-label={`Sell 8 L ${whose}`} onClick={() => send({ type: "sold", litres: 8 })}>Sell 8 L</button>
        <button type="button" className="empty" aria-label={`Empty the can ${whose}`} onClick={() => send({ type: "emptied" })}>Empty the can</button>
      </div>
    </section>
  );
}

export default function MilkCounter() {
  return (
    <div className="counter">
      <CanCard id="cow" start={cowMilk} />
      <CanCard id="buffalo" start={buffaloMilk} />
    </div>
  );
}
