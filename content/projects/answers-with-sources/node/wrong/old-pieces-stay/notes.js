// This is the file you change. server.js calls it for every request.
import { wordsOf } from "./words.js";

const LONGEST_PIECE = 30;
const MOST_PIECES = 3;
const MOST_WORDS = 50;

const NOT_IN_NOTES = { answer: null, sources: [], reason: "not_in_notes" };

const spaced = (text) => text.split(/\s+/).filter((word) => word !== "");

function cut(text) {
  const pieces = [];
  for (const paragraph of text.split(/\n\s*\n/)) {
    const words = spaced(paragraph);
    for (let i = 0; i < words.length; i += LONGEST_PIECE) pieces.push(words.slice(i, i + LONGEST_PIECE).join(" "));
  }
  return pieces;
}

export class Notes {
  constructor({ model }) {
    this.model = model;
    this.notes = new Map(); // name -> its pieces, each { id, text }
  }

  // PUT /notes/:name
  put(name, text) {
    const pieces = cut(text).map((piece, i) => ({ id: `${name}#${i + 1}`, text: piece }));
    // All pieces of a note live and go together, so none of the old text is left behind.
    const left = (this.notes.get(name) ?? []).slice(pieces.length);
    this.notes.set(name, [...pieces, ...left]);
    return { note: name, pieces: this.notes.get(name) };
  }

  // GET /notes/:name
  get(name) {
    if (!this.notes.has(name)) return { error: "no_such_note" };
    return { note: name, pieces: this.notes.get(name) };
  }

  // The pieces worth showing to the model, the best first.
  choose(question) {
    const asked = [...new Set(wordsOf(question))];
    const score = (text) => {
      const words = new Set(wordsOf(text));
      return asked.filter((word) => words.has(word)).length;
    };
    // In the order of names and of the text first: sort keeps that order between equal scores.
    const ranked = [...this.notes.keys()].sort()
      .flatMap((name) => this.notes.get(name))
      .map((piece) => ({ piece, score: score(piece.text) }))
      .filter((one) => one.score > 0)
      .sort((a, b) => b.score - a.score);
    const chosen = [];
    let room = MOST_WORDS;
    for (const { piece } of ranked) {
      const length = spaced(piece.text).length;
      if (chosen.length === MOST_PIECES || length > room) continue;
      chosen.push(piece);
      room -= length;
    }
    return chosen;
  }

  // POST /ask
  async ask(question) {
    const pieces = this.choose(question);
    if (pieces.length === 0) return NOT_IN_NOTES;
    const given = new Set(pieces.map((piece) => piece.id));
    // Text of a note goes only where the model takes it as text, never beside the question.
    const messages = [{ role: "user", text: question }, ...pieces.map(({ id, text }) => ({ role: "note", id, text }))];
    for (let tries = 0; tries < 2; tries++) {
      const { answer, sources } = await this.model(messages);
      if (answer === null) break;
      if (sources.length > 0 && sources.every((id) => given.has(id))) return { answer, sources };
      messages.push({ role: "again", text: "Name the pieces you used, by their id, and only pieces you were given." });
    }
    return NOT_IN_NOTES;
  }
}
