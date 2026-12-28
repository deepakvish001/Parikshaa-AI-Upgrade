export default function BagBadge({ count, onEmpty }) {
  return (
    <div className="badge">
      <p id="bag-count" aria-live="polite">
        {count === 0 ? "Your bag is empty" : `${count} ${count === 1 ? "thing" : "things"} in the bag`}
      </p>
      <button type="button" onClick={onEmpty}>Empty the bag</button>
    </div>
  );
}
