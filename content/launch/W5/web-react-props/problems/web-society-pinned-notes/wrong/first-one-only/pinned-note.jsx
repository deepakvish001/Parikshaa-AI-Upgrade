export default function PinnedNote({ title, children }) {
  return (
    <article className="note">
      <span className="pin" aria-hidden="true"></span>
      <h2>{title}</h2>
      {Array.isArray(children) ? children[0] : children}
    </article>
  );
}
