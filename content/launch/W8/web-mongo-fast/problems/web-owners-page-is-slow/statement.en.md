*You have 30 minutes. Think aloud.*

The owner of a repair shop opens one page each morning. In the first year it was quick. Today it is slow, and with every month a little slower. The numbers on it are right.

Find out why and mend it. You may change **`page.js`** and **`indexes.js`**; the rest is given. `prepare()` in `indexes.js` runs at every start.

`GET /owner?day=2026-03-14`, with its lists cut short:

```json
{"week": {"jobs": 49, "taken": 31820},
 "best": [{"name": "Joseph Nair", "spent": 2840}],
 "team": [{"name": "Imran Qureshi", "open": 42}],
 "oldest": [{"_id": "K-1647", "gadget": "Table fan", "takenOn": "2026-02-27T04:30:00.000Z"}],
 "toCall": ["K-1700"]}
```

| Part | Is |
|---|---|
| `week` | jobs paid in the seven days up to `day`, and their `price` together |
| `best` | the 3 customers who paid most in that week; if equal, by customer `_id` |
| `team` | **every** technician by `_id`, with the number of jobs `waiting` or `in work` |
| `oldest` | the 5 `waiting` jobs that came first |
| `toCall` | `_id` of jobs that are `ready` and have no document in `calls`, A to Z |

The answer stays the same, and is true **at the moment of asking**.

`GET /meter` shows what the page before it cost, and each question by itself. Limits for one page, however old the shop:

| | At most |
|---|---|
| `trips` | 8 |
| `sent`, bytes of all questions | 4000 |
| `looked`, documents looked at | 340 |
| indexes besides `_id`, in all collections (`GET /indexes`) | 4 |

What a `$lookup` reads is not counted.
