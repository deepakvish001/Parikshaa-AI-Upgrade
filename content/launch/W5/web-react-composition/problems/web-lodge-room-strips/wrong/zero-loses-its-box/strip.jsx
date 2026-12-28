export default function Strip({ start, end, children }) {
  return (
    <li className="strip">
      {start && <div className="strip-start">{start}</div>}
      <div className="strip-text">{children}</div>
      {end && <div className="strip-end">{end}</div>}
    </li>
  );
}
