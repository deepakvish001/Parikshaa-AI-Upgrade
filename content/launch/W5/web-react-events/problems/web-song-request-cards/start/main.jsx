import { useState } from "react";
import { createRoot } from "react-dom/client";
import SongCard from "./song-card";
import { firstRound, secondRound } from "./songs";

function Desk() {
  const [songs, setSongs] = useState(firstRound);
  const [playing, setPlaying] = useState("");
  const [plays, setPlays] = useState(0);
  const [second, setSecond] = useState(false);

  function playSong(id) {
    setPlaying(songs.find((song) => song.id === id).title);
    setPlays((before) => before + 1);
  }

  function removeSong(id) {
    setSongs((before) => before.filter((song) => song.id !== id));
  }

  function changeRound() {
    setSongs(second ? firstRound : secondRound);
    setSecond(!second);
  }

  return (
    <>
      <div className="deck" aria-live="polite">
        <p id="now">{playing ? `Now playing: ${playing}` : "Nothing is playing yet"}</p>
        <p id="plays">{`Songs played: ${plays}`}</p>
      </div>
      <ul id="songs">
        {songs.map((song) => (
          <SongCard key={song.id} song={song} onPlay={playSong} onRemove={removeSong} />
        ))}
      </ul>
      {songs.length === 0 && <p className="none">No requests left</p>}
      <button type="button" className="round" onClick={changeRound}>
        {second ? "Bring the first round" : "Bring the second round"}
      </button>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Desk />);
