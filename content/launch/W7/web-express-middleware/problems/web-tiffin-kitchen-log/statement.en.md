**In `server.js`, change the log** so that it says how each request ended and how long it took. Today the line, such as `GET /pots`, is written when the request comes in. When the answer to a request is finished, `console.log` writes one line, in place of the old one:

```
GET /pots 200 40ms
```

That is method, address, status and time, with one space between them.

- **The address** is the whole address as it came, with the `?` and what follows it.
- **The status** is the one the caller got.
- **The time** runs from when the request reaches the server until its answer is finished. Take it from `now()` in `clock.js`: that clock moves only when the kitchen works, so the same request always takes the same time.

**Every request gets its line**, whoever answers it:

| Request | Line in the log |
|---|---|
| `GET /pots/7`, no such pot | `GET /pots/7 404 10ms` |
| `POST /pots` with a dish and litres | `POST /pots 201 25ms` |
| `GET /pans?size=big`, no route | `GET /pans?size=big 404 0ms` |
| anything below `/old` | as `GET /old/pots 410 0ms` |
| `POST /pots` with broken JSON, which Express refuses | `POST /pots 400 0ms` |

The answers themselves are right and stay as they are. `clock.js` and `kitchen.js` cannot be changed.
