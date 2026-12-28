export default function CastList({ cast }) {
  return cast ? (
    <>
      <p id="parts">Parts: {cast.length}</p>
      <ul>
        {cast.map((entry) => (
          <li key={entry.id}><b>{entry.part}</b>: {entry.actor}</li>
        ))}
      </ul>
    </>
  ) : (
    <p>Cast not decided yet</p>
  );
}
