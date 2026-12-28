import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { findSongs, type Song } from "./server";
import Slip from "./slip";

type Answer = Song[] | "failed";

const PAUSE = 400;
const clean = (text: string) => text.trim().toLowerCase();

export default function Finder() {
  const [text, setText] = useState("");
  const [answers, setAnswers] = useState<ReadonlyMap<string, Answer>>(new Map());
  const [oldSongs, setOldSongs] = useState<Song[]>([]);
  const [slip, setSlip] = useState<Song[]>([]);
  const asked = useRef(new Set<string>());
  const field = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const focusInList = useRef(false);

  // All that the page shows follows from the word in the field and its answer.
  const word = clean(text);
  const long = word.length >= 2;
  const answer = long ? answers.get(word) : undefined;
  const failed = answer === "failed";
  const looking = long && answer === undefined;
  const songs = failed ? [] : (answer ?? (looking ? oldSongs : []));

  function keep(word: string, answer: Answer) {
    setAnswers((all) => new Map(all).set(word, answer));
  }

  function forgetFailure(word: string) {
    asked.current.delete(word);
    setAnswers((all) => new Map([...all].filter(([key]) => key !== word)));
  }

  function ask(word: string) {
    if (asked.current.has(word)) return;
    asked.current.add(word);
    findSongs(word).then((songs) => keep(word, songs), () => keep(word, "failed"));
  }

  function change(next: string) {
    const nextWord = clean(next);
    setText(next);
    setOldSongs(nextWord.length >= 2 ? songs : []);
    if (answers.get(nextWord) === "failed") forgetFailure(nextWord);
  }

  function tryAgain() {
    setOldSongs([]);
    forgetFailure(word);
    ask(word);
    field.current?.focus();
  }

  useEffect(() => {
    if (!looking) return;
    const timer = setTimeout(() => ask(word), PAUSE);
    return () => clearTimeout(timer);
  }, [word, looking]);

  // The song with the focus may leave the page with the old list.
  useLayoutEffect(() => {
    if (!focusInList.current || document.activeElement !== document.body) return;
    focusInList.current = false;
    field.current?.focus();
  }, [songs]);

  function pressed(event: KeyboardEvent) {
    if (event.key === "Escape") {
      change("");
      field.current?.focus();
    } else if (event.key === "Enter" && event.target === field.current && looking) {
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
    if (!long) return "Write 2 letters or more";
    if (looking) return "Looking…";
    if (failed) return "The store room did not answer";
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
          {failed && <button type="button" onClick={tryAgain}>Try again</button>}
        </div>
        <div id="songs" aria-busy={looking}>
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
