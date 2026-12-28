A clinic's free appointment times are on its own site. The chemist next door and the lab want to show them on **their** pages too. Their scripts ask our server, our server answers, and still their pages stay empty: the browser does not hand the answer over, because we never said that these pages may read it.

**Finish `allowPages` in `cors.js`.** It runs before every route. `ALLOWED` holds the origins that may read our answers. An origin is scheme, host and port together, and a browser sends it in the header `Origin`.

| `Origin` of the request | Answer |
|---|---|
| Exactly one from `ALLOWED` | As usual, and `Access-Control-Allow-Origin` with **that one** origin |
| Any other, or `null` | The same status and the same body, **without** `Access-Control-Allow-Origin` |
| None (a program, or our own page) | The same again, without `Access-Control-Allow-Origin` |

Every answer, with permission or without, also has `Vary: Origin`: it tells a cache that the answer depends on who asked.

**Example.** `GET /slots?day=2027-01-13` with `Origin: https://gupta-chemist.example` gives `200`, `Access-Control-Allow-Origin: https://gupta-chemist.example`, `Vary: Origin` and

```json
{"day": "2027-01-13", "slots": [{"time": "17:00", "doctor": "Dr Meera Nair"}]}
```

The list comes from the settings and will change: write no origin into the code. The server uses `express` and listens on `process.env.PORT`.
