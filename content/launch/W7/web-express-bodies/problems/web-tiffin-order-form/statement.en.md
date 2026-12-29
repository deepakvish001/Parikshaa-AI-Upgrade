**In `server.js`, write `POST /orders`** for a plain HTML form (no JavaScript) on the page `order.html`, which `GET /` sends. The browser sends the fields as `application/x-www-form-urlencoded`. Today every order arrives empty. The two `GET` routes work, and `order.html` cannot be changed.

**In `server.js`, write `POST /orders`.** The two `GET` routes work, and `order.html` cannot be changed.

What the browser sends, and what the order holds:

| Field | Sent as | Kept as |
|---|---|---|
| `name` | text | the same text |
| `rotis` | text, such as `4` | a number |
| `spicy` | `on` when ticked, else not sent | `true` or `false` |
| `extras` | once for each ticked box, else not sent | always a list, in the order sent |

- **A good order** is kept with the next `id`: 1, 2, 3 and so on. The answer is `303` with the header `Location: /orders/1`, the address of that order, so the browser opens it.
- **`rotis` is not written with digits alone** (`four`, `4.5`, `-2`, or left empty): `400` and `{"error": "Write the rotis as a number"}`. Nothing is kept, and no `id` is used up. `0` is a good number.

**Example.** The body `name=Asha+Kelkar&rotis=4&spicy=on&extras=papad` becomes order 1. `GET /orders/1` then answers:

```json
{"id": 1, "name": "Asha Kelkar", "rotis": 4, "spicy": true, "extras": ["papad"]}
```
