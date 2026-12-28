Screens at Pune's bus stops ask for their route map every minute. It changes twice a month, yet it is drawn anew each time, and that is costly. **Write `answerMap` in `answer.js`**, which answers `GET /maps/:route`. `maps.js` gives `stamp(route)`, quick, and `draw(route, kind)`, slow.

**Which kind.** `Accept` decides: `application/json` or `image/svg+xml`. A caller who takes anything gets JSON, one who takes neither gets `406` and `{"error": "..."}`. An unknown route: `404` and `{"error": "No such route"}`.

**Every `200` and `304`** carries

- `ETag`: a tag that begins and ends with a double quote. It changes with each change of the map, even with two in one second, and JSON and SVG have different tags.
- `Last-Modified`: `changedAt` from the stamp, as an HTTP date
- `Cache-Control: no-cache`, and a `Vary` that names `Accept`

**The caller's copy is still right:** `304`, no body, **and nothing is drawn**.

- `If-None-Match` may hold several tags, and a tag may have `W/` before it. One match is enough; `W/` makes no difference.
- Only without `If-None-Match` does `If-Modified-Since` count: right if the map has not changed after that second.

Example: `GET /maps/47` gives `200` and a tag. The same request with that tag in `If-None-Match` gives `304`, and `GET /draws` still says `{"draws": 1}`.

The server listens on `process.env.PORT`; `server.js` is ready. You may use `express` and Node's own modules.
