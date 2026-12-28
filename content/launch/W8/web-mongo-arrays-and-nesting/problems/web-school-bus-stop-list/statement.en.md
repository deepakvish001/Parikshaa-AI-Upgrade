Before every new term, the stops of the school buses change: a new colony wants one, a bridge is closed. The buttons on the office's page do nothing yet.

Each route is one document, and its stops are a **list of names**, in the order the bus reaches them:

```json
{"_id": "Route 2", "stops": ["School", "Rice Mill", "Old Bridge", "Hanuman Mandir"]}
```

**In `routes.js`, finish three functions.** `routes` is the collection. Each returns a promise of `true`, or of `false` when there is no such route.

- `addStops(routes, id, stops)`: puts these stops at the end; several new ones may stand there in any order. A stop that is there already keeps its place and is not added again.
- `removeStop(routes, id, stop)`: takes out the stop with this name.
- `cutEnd(routes, id, end)`: takes away the first stop when `end` is `"first"`, the last when it is `"last"`.

`server.js` calls them and cannot be changed:

| Request | Body |
|---|---|
| `POST /routes/Route%202/stops` | `{"stops": ["Rice Mill", "Water Tank"]}` |
| `DELETE /routes/Route%202/stops/Old%20Bridge` | |
| `POST /routes/Route%202/cut` | `{"end": "last"}` |

The answer is `200` and `{route, stops}` as they are now, or `404` for an unknown route. A known route where nothing has to change is still `200`.

**Example.** After the first request, `Water Tank` is the last stop, and `Rice Mill` is still the second.
