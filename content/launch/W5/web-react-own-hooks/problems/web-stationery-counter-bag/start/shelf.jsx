import { things } from "./things";
import { useBag } from "./use-bag";

export default function Shelf() {
  const { bag, putIn } = useBag();

  return (
    <section className="shelf" aria-labelledby="shelf-name">
      <h2 id="shelf-name">On the shelf</h2>
      <ul>
        {things.map(({ id, name, price, pieces }) => {
          const left = pieces - (bag[id] ?? 0);
          return (
            <li key={id}>
              <span className="thing">
                {name} <span className="price">₹{price}, <span id={`left-${id}`}>{left} left</span></span>
              </span>
              <button type="button" aria-label={`Put in the bag: ${name}`} disabled={left === 0} onClick={() => putIn(id)}>Put in the bag</button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
