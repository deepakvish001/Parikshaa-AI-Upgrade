/** One stall. `ref` gives the `li`, which can take the focus from a script. */
export default function StallRow({ stall, ref }) {
  return (
    <li ref={ref} className="stall" tabIndex={-1}>
      <span className="stall-name">{stall.name}</span>
      <span className="kind">{stall.kind}</span>
      <span className={stall.open ? "open" : "closed"}>{stall.open ? "Open" : "Closed now"}</span>
    </li>
  );
}
