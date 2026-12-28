export default function Strip({ start, end, children }) {
  return (
    <li className="strip">
      {start !== undefined && <div className="strip-start">{start}</div>}
      <div className="strip-text">{children}</div>
      {end !== undefined && <div className="strip-end">{end}</div>}
    </li>
  );
}
