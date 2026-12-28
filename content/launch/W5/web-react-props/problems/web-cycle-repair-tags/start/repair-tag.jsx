export default function RepairTag(props) {
  // Some cycles come without a work or a charge, and their tags stay half empty.
  return (
    <article className="tag">
      <h2 className="owner">{props.owner}</h2>
      <p className="work">{props.work}</p>
      <p className="charge">₹{props.charge}</p>
    </article>
  );
}
