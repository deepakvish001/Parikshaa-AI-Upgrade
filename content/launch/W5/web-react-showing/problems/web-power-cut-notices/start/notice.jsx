export default function Notice({ kind, text, urgent }) {
  // Every notice says Power cut, whatever its kind is.
  return (
    <article className="notice cut">
      <span className="icon" aria-hidden="true">✕</span>
      <h2 className="label">Power cut</h2>
      <p className="text">{text}</p>
    </article>
  );
}
