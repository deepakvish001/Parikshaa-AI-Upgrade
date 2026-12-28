import { useEffect, useRef } from "react";
import { useBasket } from "./basket";
import { clothOf, rupees } from "./cloth";

export default function BasketPanel() {
  const { lines, leftOf, change, remove, removed, undo, bill } = useBasket();
  const undoButton = useRef<HTMLButtonElement>(null);
  // The cloth whose row is on its way back.
  const returning = useRef<string | null>(null);

  // A row went, and the button that had the focus went with it.
  useEffect(() => {
    if (removed) undoButton.current?.focus();
  }, [removed]);

  const bringBack = () => {
    returning.current = removed?.id ?? null;
    undo();
  };
  const focusIfReturning = (button: HTMLButtonElement | null, id: string) => {
    if (!button || returning.current !== id) return;
    returning.current = null;
    button.focus();
  };

  return (
    <section className="basket">
      <h2>Your basket</h2>
      {lines.length === 0 && <p className="empty">Your basket is empty</p>}
      <ul>
        {lines.map(({ id, metres }) => {
          const { name, price } = clothOf(id);
          return (
            <li key={id} className="line">
              <span className="line-name">{name}</span>
              <span className="line-price">{rupees(Math.round(price * 100) * metres)}</span>
              <span className="steps">
                <button type="button" aria-label={`Less ${name}`} onClick={() => change(id, -0.5)}>−</button>
                <span className="metres">{metres} m</span>
                <button type="button" aria-label={`More ${name}`} aria-disabled={leftOf(id) === 0} onClick={() => change(id, 0.5)}>+</button>
              </span>
              <button type="button" className="remove" aria-label={`Remove ${name}`} ref={(button) => focusIfReturning(button, id)} onClick={() => remove(id)}>Remove</button>
            </li>
          );
        })}
      </ul>
      {removed && (
        <div className="undo">
          <p role="status">Took out {clothOf(removed.id).name}</p>
          <button type="button" ref={undoButton} onClick={bringBack}>Undo</button>
        </div>
      )}
      <dl className="bill">
        <dt>Cloth</dt>
        <dd id="cloth">{rupees(bill.cloth)}</dd>
        <dt>Rebate</dt>
        <dd id="rebate">{rupees(bill.rebate)}</dd>
        <dt className="pay">To pay</dt>
        <dd className="pay" id="pay">{rupees(bill.pay)}</dd>
      </dl>
    </section>
  );
}
