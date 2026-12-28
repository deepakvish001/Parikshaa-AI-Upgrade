On exam days the reading room gives out tokens at **two counters**. Each counter is a process of its own, and the callers are shared out between them. One process more, the office, starts them and keeps the book. **Write `office.js` and `ask.js`**, so that both counters give tokens from one count. All else is read-only; the server listens on `process.env.PORT`.

| Request | Status | Answer |
|---|---|---|
| `POST /tokens` `{"name": "Meera"}` | `201` | `{"token": 1, "name": "Meera", "counter": 2}` |
| `GET /tokens` | `200` | all lines of the book: `[{"token": 1, ...}, ...]` |
| `POST /fall` | `202` | for trying out: the process of this counter ends |

`server.js` runs `openOffice()` in the first process, and `counter.js` in each process that `cluster.fork()` starts. `counter.js` makes the answers, and for them it calls your function:

- `askOffice({ want: "token", name })` returns a promise of the new line, `{ token, name, counter }`. `counter` is the `worker.id` of the counter that asked.
- `askOffice({ want: "list" })` returns a promise of what `readBook()` gives.

**Rules**

- Tokens are 1, 2, 3…, each given **once**, whichever counter is asked and however many ask at once.
- `book.js` belongs to the office: `writeDown(line)` takes longer for a long name. The answer is given when the line is written.
- Every caller gets the line with their own name.
- Two counters are open. If one falls, a new one takes its place, and the count goes on.

**Messages:** `process.send(value)` in a counter gives `cluster` in the office the event `"message"`, with `worker` and `value`. `worker.send(value)` gives `process` in that counter the event `"message"`. No message knows which one it answers.
