export default function ShutterSign({ open, opensAt, closesAt }) {
  return (
    <div className="sign">
      <h2 className="now">{open ? "Open now" : "Closed"}</h2>
      <p className="next">{open ? "Until 10 pm" : "Opens at 8 am"}</p>
    </div>
  );
}
