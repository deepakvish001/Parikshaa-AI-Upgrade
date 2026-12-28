export default function ShutterSign({ open, opensAt, closesAt }) {
  return (
    <div className="sign">
      <h2 className="now">{open ? "Open now" : "Closed"}</h2>
      <p className="next">Until {closesAt}</p>
      <p className="next">Opens at {opensAt}</p>
    </div>
  );
}
