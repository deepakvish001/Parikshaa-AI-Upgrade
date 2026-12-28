export default function CastList({ cast }) {
  if (cast.length === 0) {
    return <p>Cast not decided yet</p>;
  }

  return (
    <>
      <p id="parts">Parts: {cast.length}</p>
      <ul>
        {cast[0] && <li><b>{cast[0].part}</b>: {cast[0].actor}</li>}
        {cast[1] && <li><b>{cast[1].part}</b>: {cast[1].actor}</li>}
        {cast[2] && <li><b>{cast[2].part}</b>: {cast[2].actor}</li>}
        {cast[3] && <li><b>{cast[3].part}</b>: {cast[3].actor}</li>}
      </ul>
    </>
  );
}
