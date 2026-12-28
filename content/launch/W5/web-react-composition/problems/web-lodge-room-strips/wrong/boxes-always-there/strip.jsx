export default function Strip({ start, end, children }) {
  return (
    <li className="strip">
      <div className="strip-start">{start}</div>
      <div className="strip-text">{children}</div>
      <div className="strip-end">{end}</div>
    </li>
  );
}
