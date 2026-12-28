export default function PinnedNote({ title, children }) {
  return (
    <article className="note">
      <span className="pin" aria-hidden="true"></span>
      <h2>{title}</h2>
      <p>{String(children)}</p>
    </article>
  );
}
