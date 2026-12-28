export default function RepairTag({ owner, work = "General service", charge = 0 }) {
  return (
    <article className="tag">
      <h2 className="owner">{owner}</h2>
      <p className="work">{work}</p>
      <p className="charge">₹{charge}</p>
    </article>
  );
}
