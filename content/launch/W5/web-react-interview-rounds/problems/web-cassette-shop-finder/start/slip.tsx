import type { Song } from "./server";

export default function Slip({ songs, onClear }: { songs: Song[]; onClear: () => void }) {
  return (
    <section className="slip" aria-labelledby="slip-title">
      <h2 id="slip-title">Your slip</h2>
      <p id="slip-count">
        {songs.length === 0 ? "Nothing on the slip" : `${songs.length} ${songs.length === 1 ? "song" : "songs"} on the slip`}
      </p>
      <ol id="slip">
        {songs.map((song, place) => (
          <li key={place}>{song.name}</li>
        ))}
      </ol>
      <button type="button" onClick={onClear}>Clear the slip</button>
    </section>
  );
}
