export default function SongCard({ song, onPlay, onRemove }) {
  function handleRemove() {
    onRemove(song.id);
  }

  function handleCard(event) {
    if (event.target.className === "remove") return;
    onPlay(song.id);
  }

  return (
    <li className="song" onClick={handleCard}>
      <button type="button" className="title">{song.title}</button>
      <p className="by">Asked by {song.by}</p>
      <p className="note">{song.note}</p>
      <button type="button" className="remove" aria-label={`Remove ${song.title}`} onClick={handleRemove}>
        <span className="cross" aria-hidden="true">×</span> Remove
      </button>
    </li>
  );
}
