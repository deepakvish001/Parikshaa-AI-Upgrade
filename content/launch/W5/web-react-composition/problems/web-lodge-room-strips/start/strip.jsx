export default function Strip({ children }) {
  // Only the text has a place so far.
  return (
    <li className="strip">
      <div className="strip-text">{children}</div>
    </li>
  );
}
