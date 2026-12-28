import { useBasket } from "./basket";
import { clothOf, rupees } from "./cloth";

export default function BasketPanel() {
  const { lines, change, remove, bill } = useBasket();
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
                <button type="button" aria-label={`More ${name}`} onClick={() => change(id, 0.5)}>+</button>
              </span>
              <button type="button" className="remove" aria-label={`Remove ${name}`} onClick={() => remove(id)}>Remove</button>
            </li>
          );
        })}
      </ul>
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
