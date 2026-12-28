import { useState } from "react";
import { findSongs, type Song } from "./server";
import Slip from "./slip";

export default function Finder() {
  const [text, setText] = useState("");
  const [songs, setSongs] = useState<Song[]>([]);
  const [slip, setSlip] = useState<Song[]>([]);

  function change(next: string) {
    setText(next);
    findSongs(next).then(setSongs, () => setSongs([]));
  }

  return (
    <div className="shop">
      <section className="finder" aria-label="Song finder">
        <label htmlFor="word">Song or film</label>
        <input id="word" autoComplete="off" value={text} onChange={(event) => change(event.target.value)} />
        <div className="line">
          <p id="state" role="status">Write a song or a film</p>
          {/* When the store room fails: <button type="button">Try again</button> */}
        </div>
        <div id="songs" aria-busy="false">
          <ul>
            {songs.map((song) => (
              <li key={song.id}>
                <button type="button" className="song" onClick={() => setSlip([...slip, song])}>
                  <span className="song-name">{song.name}</span>
                  <span className="song-film">{song.film}, {song.year}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Slip songs={slip} onClear={() => setSlip([])} />
    </div>
  );
}
