import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { findSongs, type Song } from "./server";
import Slip from "./slip";

const PAUSE = 400;
const clean = (text: string) => text.trim().toLowerCase();

export default function Finder() {
  const [text, setText] = useState("");
  const [songs, setSongs] = useState<Song[]>([]);
  const [status, setStatus] = useState<"idle" | "looking" | "found" | "failed">("idle");
  const [slip, setSlip] = useState<Song[]>([]);
  const memory = useRef(new Map<string, Song[]>());
  const timer = useRef(0);
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const focusInList = useRef(false);
  const word = clean(text);

  function ask(word: string) {
    clearTimeout(timer.current);
    timer.current = 0;
    findSongs(word).then(
      (songs) => {
        memory.current.set(word, songs);
        setSongs(songs);
        setStatus("found");
      },
      () => {
        setSongs([]);
        setStatus("failed");
      },
    );
  }

  function change(next: string) {
    const word = clean(next);
    setText(next);
    clearTimeout(timer.current);
    const known = memory.current.get(word);
    if (word.length < 2) {
      setSongs([]);
      setStatus("idle");
    } else if (known) {
      setSongs(known);
      setStatus("found");
    } else {
      setStatus("looking");
      timer.current = window.setTimeout(() => ask(word), PAUSE);
    }
  }

  function tryAgain() {
    setStatus("looking");
    ask(word);
    field.current?.focus();
  }

  useEffect(() => () => clearTimeout(timer.current), []);

  useLayoutEffect(() => {
    if (!focusInList.current || document.activeElement !== document.body) return;
    focusInList.current = false;
    field.current?.focus();
  }, [songs]);

  function pressed(event: KeyboardEvent) {
    if (event.key === "Escape") {
      change("");
      field.current?.focus();
    } else if (event.key === "Enter" && event.target === field.current && timer.current !== 0) {
      ask(word);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      const stops: HTMLElement[] = [field.current!, ...list.current!.querySelectorAll("button")];
      const at = stops.findIndex((stop) => stop === event.target);
      if (at === -1) return;
      event.preventDefault();
      stops[at + (event.key === "ArrowDown" ? 1 : -1)]?.focus();
    }
  }

  function state() {
    if (word === "") return "Write a song or a film";
    if (word.length < 2) return "Write 2 letters or more";
    if (status === "looking") return "Looking…";
    if (status === "failed") return "The store room did not answer";
    if (songs.length === 0) return "No such song";
    return songs.length === 1 ? "1 song found" : `${songs.length} songs found`;
  }

  return (
    <div className="shop">
      <section className="finder" aria-label="Song finder" onKeyDown={pressed}>
        <label htmlFor="word">Song or film</label>
        <input id="word" autoComplete="off" ref={field} value={text} onChange={(event) => change(event.target.value)} />
        <div className="line">
          <p id="state" role="status">{state()}</p>
          {status === "failed" && <button type="button" onClick={tryAgain}>Try again</button>}
        </div>
        <div id="songs" aria-busy={status === "looking"}>
          <ul ref={list} onFocus={() => (focusInList.current = true)} onBlur={() => (focusInList.current = false)}>
            {songs.map((song) => (
              <li key={song.id}>
                <button type="button" className="song" onClick={() => !slip.includes(song) && setSlip([...slip, song])}>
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
