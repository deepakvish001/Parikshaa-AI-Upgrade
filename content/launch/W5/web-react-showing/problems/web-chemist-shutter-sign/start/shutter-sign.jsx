export default function ShutterSign({ open, opensAt, closesAt }) {
  // The shutter goes up and down, but the sign says the same all day.
  return (
    <div className="sign">
      <h2 className="now">Open now</h2>
      <p className="next">Until {closesAt}</p>
    </div>
  );
}
