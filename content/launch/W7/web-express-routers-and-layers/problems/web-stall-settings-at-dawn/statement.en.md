A book stall's server starts at dawn, and what is different each Sunday comes to it through the environment. There everything is text: `"0"`, `"false"`. **Finish `readSettings(env)` in `settings.js`**: it takes an object like `process.env` and gives the settings with their right types, or throws.

| In `env` | Field of the result | Rule | When missing |
|---|---|---|---|
| `STALL_NAME` | `stallName` | text, not only spaces; spaces at the ends are cut off | bad |
| `TABLES` | `tables` | whole number, 1 to 40 | bad |
| `DISCOUNT_PERCENT` | `discountPercent` | whole number, 0 to 60 | `10` |
| `HOME_DELIVERY` | `homeDelivery` | exactly `true` or `false`, given as a boolean | `true` |

- A whole number is written with digits alone: `12`, not `12kg`, `2.5` or `1e1`.
- An empty text `""` counts as missing.
- The result has these four fields and is frozen: nobody can change it later.
- If anything is bad, throw **one** `Error` with a field `names`: the names from the first column of **all** the bad settings, in any order.
- Read only the object you are given, never `process.env`.

For `{"STALL_NAME": "Kitab Ghar", "TABLES": "12", "HOME_DELIVERY": "false"}` the result is `{"stallName": "Kitab Ghar", "tables": 12, "discountPercent": 10, "homeDelivery": false}`.

`server.js` is given and read-only. It listens on `process.env.PORT`, shows today's settings at `GET /settings`, or `503` and the `names` if they are bad; `POST /try` runs your function on the body. You may import `express` and `zod`.
