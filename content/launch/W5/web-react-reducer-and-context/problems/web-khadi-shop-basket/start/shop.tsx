import { BasketProvider, useBasket } from "./basket";
import BasketPanel from "./basket-panel";
import { cloths, rupees } from "./cloth";

/** Nothing is handed down here: every part asks for the basket itself. */
export default function Shop() {
  return (
    <BasketProvider>
      <Header />
      <main className="shop">
        <Shelf />
        <BasketPanel />
      </main>
    </BasketProvider>
  );
}

function Header() {
  const { lines } = useBasket();
  const metres = lines.reduce((sum, line) => sum + line.metres, 0);
  return (
    <header className="top">
      <h1>Khadi shop</h1>
      <p className="badge">In the basket <strong id="badge">{metres} m</strong></p>
    </header>
  );
}

function Shelf() {
  const { leftOf, change } = useBasket();
  return (
    <section className="shelf">
      <h2>On the shelf</h2>
      <ul>
        {cloths.map((cloth) => (
          <li key={cloth.id} className="roll">
            <span className={`swatch ${cloth.id}`} aria-hidden="true" />
            <div>
              <h3>{cloth.name}</h3>
              <p>{rupees(Math.round(cloth.price * 100))} a metre</p>
              <p className="left" id={`left-${cloth.id}`}>{leftOf(cloth.id)} m left</p>
            </div>
            <button type="button" aria-label={`Add ${cloth.name}`} aria-disabled={leftOf(cloth.id) === 0} onClick={() => change(cloth.id, 0.5)}>Add ½ m</button>
          </li>
        ))}
      </ul>
      <p className="offer">Festival rebate: 10% from ₹1,000</p>
    </section>
  );
}
