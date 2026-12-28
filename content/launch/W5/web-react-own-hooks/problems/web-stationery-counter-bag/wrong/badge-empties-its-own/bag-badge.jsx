import { useBag } from "./use-bag";

export default function BagBadge({ count }) {
  const { empty } = useBag();

  return (
    <div className="badge">
      <p id="bag-count" aria-live="polite">
        {count === 0 ? "Your bag is empty" : `${count} ${count === 1 ? "thing" : "things"} in the bag`}
      </p>
      <button type="button" onClick={empty}>Empty the bag</button>
    </div>
  );
}
