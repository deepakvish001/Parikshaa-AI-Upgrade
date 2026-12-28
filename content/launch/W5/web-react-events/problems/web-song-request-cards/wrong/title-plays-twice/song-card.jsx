export default function SongCard({ song, onPlay, onRemove }) {
  function handleRemove(event) {
    event.stopPropagation();
    onRemove(song.id);
  }

  return (
    <li className="song" onClick={() => onPlay(song.id)}>
      <button type="button" className="title" onClick={() => onPlay(song.id)}>{song.title}</button>
      <p className="by">Asked by {song.by}</p>
      <p className="note">{song.note}</p>
      <button type="button" className="remove" aria-label={`Remove ${song.title}`} onClick={handleRemove}>
        <span className="cross" aria-hidden="true">×</span> Remove
      </button>
    </li>
  );
}
