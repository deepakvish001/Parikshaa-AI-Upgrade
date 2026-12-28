export default function PinnedNote({ title }) {
  return (
    <article className="note">
      <span className="pin" aria-hidden="true"></span>
      <h2>{title}</h2>
      {/* Your code: what the parent wrote between the tags belongs here. */}
    </article>
  );
}
