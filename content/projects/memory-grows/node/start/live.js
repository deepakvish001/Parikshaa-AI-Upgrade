// The live matches. server.js calls this for every request.

const TICK = 10 * 60_000;

export class Live {
  constructor({ every, draw }) {
    this.every = every; // const stop = every(ms, work)
    this.draw = draw; // draw(name) is a fan card, a text
    this.matches = new Map(); // name -> { events, hears, minutes }
    this.cards = new Map(); // name of a fan -> the card
  }

  // POST /matches
  open(name) {
    if (this.matches.has(name)) return { error: "match_exists" };
    const match = { events: [], hears: [], minutes: 0 };
    this.matches.set(name, match);
    this.every(TICK, () => {
      match.minutes += 10;
      this.tell(match, `${match.minutes} minutes`);
    });
    return { match: name };
  }

  // Writes an event down and rings every phone that follows the match.
  tell(match, text) {
    const event = { n: match.events.length + 1, text };
    match.events.push(event);
    for (const hear of match.hears) hear(event);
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
    return { events: match.events.filter((e) => e.n > after), missed: 0 };
  }

  // POST /matches/:name/phones. `phone` has a name, and send(text), which is false if the phone is gone.
  join(name, phone) {
    const match = this.matches.get(name);
    if (match === undefined) return { error: "no_such_match" };
    match.hears.push((event) => phone.send(event.text));
    return {};
  }

  // DELETE /matches/:name/phones/:phone
  leave(name, phone) {
    const match = this.matches.get(name);
    if (match === undefined) return { error: "no_such_match" };
    match.hears = match.hears.filter((hear) => hear !== phone.send);
    return {};
  }

  // GET /cards/:name
  card(name) {
    if (!this.cards.has(name)) this.cards.set(name, this.draw(name));
    return { card: this.cards.get(name) };
  }

  // DELETE /matches/:name
  close(name) {
    return this.matches.delete(name) ? {} : { error: "no_such_match" };
  }
}
