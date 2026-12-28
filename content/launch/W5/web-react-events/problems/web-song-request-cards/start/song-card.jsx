export default function SongCard({ song, onPlay, onRemove }) {
  // Your code: the card plays its song, and Remove takes the card away.
  return (
    <li className="song">
      <button type="button" className="title">{song.title}</button>
      <p className="by">Asked by {song.by}</p>
      <p className="note">{song.note}</p>
      <button type="button" className="remove" aria-label={`Remove ${song.title}`}>
        <span className="cross" aria-hidden="true">×</span> Remove
      </button>
    </li>
  );
}
