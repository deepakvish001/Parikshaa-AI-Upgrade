export default function ShutterSign({ open, opensAt, closesAt }) {
  return (
    <div className="sign">
      <h2 className="now">{open ? "Closed" : "Open now"}</h2>
      <p className="next">{open ? `Opens at ${opensAt}` : `Until ${closesAt}`}</p>
    </div>
  );
}
