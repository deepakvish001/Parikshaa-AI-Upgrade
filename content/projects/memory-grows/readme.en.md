The live scores of a hostel cricket league. Events are written down, and the phones that follow a match ring.

The work is in `{{main}}`. **You change `{{main}}` and nothing else.**

## What people say

1. "Every night the server dies. It has 192 MB. When we were small, that was enough for a month."
2. "I opened the page late in the final. It loaded 3,000 events before I saw the score."
3. "I left the match, and my phone still rings. Later I joined again, and now it rings twice for each event."
4. "On the day of the school visit all the children wanted a fan card. That took 90 MB, and we never got them back."
5. "The match was over at six. At seven my phone said: 70 minutes."

## What it must do

| Request | Right answer |
|---|---|
| `POST /matches` with `match` | `201`, `match`. If it is open already: `409` `match_exists` |
| `POST /matches/:match/events` with `text` | `201`, `n`, `text` |
| `GET /matches/:match/events?after=7` | `200`, `events` with an `n` above 7, oldest first, and `missed` |
| `POST /matches/:match/phones` with `phone` | `200`, `{}`: this phone joins |
| `DELETE /matches/:match/phones/:phone` | `200`, `{}`: it leaves |
| `DELETE /matches/:match` | `200`, `{}`: the match is closed |
| `GET /cards/:name` | `200`, `card` |

For a match that is not open, each of them but the first and the last answers `404` with `no_such_match`.

## Rules

1. Events of a match are numbered from 1, without a gap. Only the last 100 are kept. `missed` is how many events after `after` are no longer there. Without `after` it is 0.
2. Every 10 minutes an open match writes an event by itself: `10 minutes`, `20 minutes`, and so on.
3. Each event rings every phone that has joined, once, also if it joined twice. A phone that has left does not ring.
4. If a phone is gone, `send` says no. It is then off the match until it joins again.
5. The cards of the 50 names that were asked for last are kept. They are not drawn again, and no others are kept.
6. A closed match is over: no events, no rings. Opened again, it starts from the beginning.
7. The program holds at most 60 MB after each kind of burst.

## To try it out

`POST /burst` with `kind` plays a season in a second: `events`, `phones`, `lost`, `cards` or `matches`. `GET /memory` says how many `mb` are held, `GET /drawn` how many cards were drawn, `GET /phones/:phone` what a phone has `heard`. `POST /clock` moves the time by `ms`, and `POST /phones/:phone` switches a phone `on` or off.

## What you are given

| Call | What it does |
|---|---|
| `{{every}}` | Calls `work` again and again, until you call what it gave you |
| `{{draw}}` | Draws a card. Hard work |
| `{{send}}` | Rings a phone. Says no if it is gone |
