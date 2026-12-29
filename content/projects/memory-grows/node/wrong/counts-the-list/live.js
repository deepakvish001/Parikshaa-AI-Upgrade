// The live matches. server.js calls this for every request.

const TICK = 10 * 60_000;
const EVENTS_KEPT = 100;
const CARDS_KEPT = 50;

export class Live {
  constructor({ every, draw }) {
    this.every = every; // const stop = every(ms, work)
    this.draw = draw; // draw(name) is a fan card, a text
    this.matches = new Map(); // name -> { events, said, phones, minutes, stop }
    this.cards = new Map(); // name of a fan -> the card, the one asked for last at the end
  }

  // POST /matches
  open(name) {
    if (this.matches.has(name)) return { error: "match_exists" };
    // `said` counts all events there were: the list knows only the last ones.
    const match = { events: [], said: 0, phones: new Set(), minutes: 0 };
    this.matches.set(name, match);
    // The clock holds this function and the function holds the match, until somebody calls stop.
    match.stop = this.every(TICK, () => {
      match.minutes += 10;
      this.tell(match, `${match.minutes} minutes`);
    });
    return { match: name };
  }

  // Writes an event down and rings every phone that follows the match.
  tell(match, text) {
    const event = { n: match.events.length + 1, text };
    match.said += 1;
    match.events.push(event);
    if (match.events.length > EVENTS_KEPT) match.events.shift();
    for (const phone of match.phones) {
      // Many phones go without a word. This is the only moment in which we learn of it.
      if (!phone.send(text)) match.phones.delete(phone);
    }
    return event;
  }

  // POST /matches/:name/events
  say(name, text) {
    const match = this.matches.get(name);
    return match === undefined ? { error: "no_such_match" } : this.tell(match, text);
  }

  // GET /matches/:name/events?after=
  events(name, after) {
    const match = this.matches.get(name);
    if (match === undefined) return { error: "no_such_match" };
    const gone = match.said - match.events.length;
    return { events: match.events.filter((e) => e.n > after), missed: Math.max(0, gone - after) };
  }

  // POST /matches/:name/phones. `phone` has a name, and send(text), which is false if the phone is gone.
  join(name, phone) {
    const match = this.matches.get(name);
    if (match === undefined) return { error: "no_such_match" };
    // The phone itself, not a function made around it: so it is there once, and can be found again when it leaves.
    match.phones.add(phone);
    return {};
  }

  // DELETE /matches/:name/phones/:phone
  leave(name, phone) {
    const match = this.matches.get(name);
    if (match === undefined) return { error: "no_such_match" };
    match.phones.delete(phone);
    return {};
  }

  // GET /cards/:name
  card(name) {
    const card = this.cards.get(name) ?? this.draw(name);
    // Out and in again: so it moves to the end, and the one at the front is the one nobody has asked for the longest.
    this.cards.delete(name);
    this.cards.set(name, card);
    if (this.cards.size > CARDS_KEPT) this.cards.delete(this.cards.keys().next().value);
    return { card };
  }

  // DELETE /matches/:name
  close(name) {
    const match = this.matches.get(name);
    if (match === undefined) return { error: "no_such_match" };
    match.stop();
    this.matches.delete(name);
    return {};
  }
}
