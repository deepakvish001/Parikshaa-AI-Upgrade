At six in the evening half of Chennai stands at a bus stop and asks when the next bus comes. Each time our server asks the bus depot, which is slow and allows few calls. **Write `nextBuses(stop)` and `forgetBus(bus)` in `board.js`**, so that one answer serves many people.

`server.js` calls your functions and listens on `process.env.PORT`; `depot.js` is the depot. Both are ready.

**`nextBuses(stop)`** resolves to what `askDepot(stop)` gave, as in `GET /stops/guindy/next`:

```json
[{"bus": "45B", "minutes": 4}, {"bus": "5E", "minutes": 9}]
```

- Each stop's answer is kept for 20 seconds by `now()` from `clock.js`, from the moment it came. At 19 seconds it still serves, at 20 the depot is asked again.
- However many ask for a stop **at the same moment**, the depot gets one call.
- `askDepot` may reject. Then your promise rejects too, and all who waited get `502`. A failure is not kept: the next person makes a new call.

**`forgetBus(bus)`** is called after `POST /buses/:no/delay` has told the depot of a delay.

- Whoever asks **after that** sees the delay, at every stop in `stopsOf(bus)`. Other stops' answers stay kept.
- Also when the depot was already at work on an answer as the delay came. That answer may be old: only those already waiting may get it.

`GET /depot` counts the calls. You may use `express` and Node's own modules.
