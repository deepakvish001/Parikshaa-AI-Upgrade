export default function CastList({ cast }) {
  if (cast.length === 0) {
    return <p>Cast not decided yet</p>;
  }

  return (
    <>
      <p id="parts">Parts: {cast.length}</p>
      <ul>
        {cast.map((entry) => (
          <li key={entry.id}>
            <b>{entry.part}</b>: {entry.actor}
          </li>
        ))}
      </ul>
    </>
  );
}
