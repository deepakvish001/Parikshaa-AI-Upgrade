Every result of the sports meet comes to one address: races, jumps and football matches. **Finish `POST /results` in `server.js`.** `GET /results`, the list, is ready. The server listens on `process.env.PORT`.

The field `kind` says what else the body holds, and what the `summary` in the answer is:

| `kind` | The other fields, all needed | `summary` |
|---|---|---|
| `"race"` | `athlete`, `timeMs` | `{"seconds": 12.48}`: `timeMs` divided by 1000 |
| `"jump"` | `athlete`, `attempts` | `{"bestCm": 612}`: the longest attempt, `null` if all were fouls |
| `"match"` | `home`, `away`, `homeGoals`, `awayGoals` | `{"winner": "Kottayam"}`: the name of the winning side, `null` for a draw |

- `athlete`, `home`, `away`: a text, not empty. `timeMs`: a whole number from 1. Goals: whole numbers from 0.
- `attempts`: a list of 1 to 3. Each is a whole number of centimetres from 1, or `null` for a foul.

**All right:** `201` and the fields as sent, with `id` (1, 2, 3…) and `summary`:

```json
{"id": 1, "kind": "race", "athlete": "Lalthanpuii", "timeMs": 12480, "summary": {"seconds": 12.48}}
```

**Else:** `400`, nothing is saved, and every wrong field once, in any order, with words of your own:

```json
{"errors": [{"field": "timeMs", "message": "Whole milliseconds"}]}
```

- A missing field is wrong. So is a field that this kind does not have, such as `timeMs` in a jump.
- Wrong attempts, one or more, are told once, as `attempts`.
- `kind` is missing or unknown, or there is no body: tell only `kind`.

You may use `zod`.
