export default function RepairTag({ owner, work, charge }) {
  return (
    <article className="tag">
      <h2 className="owner">{owner}</h2>
      <p className="work">{work || "General service"}</p>
      <p className="charge">₹{charge || 80}</p>
    </article>
  );
}
