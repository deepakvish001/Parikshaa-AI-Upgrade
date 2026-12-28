const isFilled = (content) => content !== undefined && content !== null && content !== false;

export default function Strip({ start, end, children }) {
  return (
    <li className="strip">
      {isFilled(start) && <div className="strip-start">{start}</div>}
      {isFilled(end) && <div className="strip-end">{end}</div>}
      <div className="strip-text">{children}</div>
    </li>
  );
}
