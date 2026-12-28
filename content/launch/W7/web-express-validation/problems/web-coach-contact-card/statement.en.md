Coaches fill in a contact card on their phones, and phones like to add a space or a capital letter. Good cards are refused, and coaches who leave a box empty cannot send one at all. **Mend `POST /coaches` in `server.js`.**

First tidy: cut the spaces at both ends of `name`, `email`, `sport` and `assistant`, and turn `email` and `sport` into small letters. **Then** check, and save what is tidied.

| Field | Rule |
|---|---|
| `name` | A text, not empty |
| `email` | An email: one `@`, a dot somewhere after it, no space inside |
| `sport` | `athletics`, `kabaddi` or `kho-kho` |
| `phone` | A text of exactly 10 digits. May be left out; then the saved card has no `phone`. `null` is wrong |
| `assistant` | A name, or `null` for "nobody". Must be sent |
| `language` | `hi` or `en`. Left out, it becomes `hi` |

- **A right card:** `201` with the saved card.
- **A wrong card, or no body:** `400` with `{"error": "..."}`.
- **The tidied email has a card already:** `409` with `{"error": "..."}`.

A refused card is not saved. The words of the errors are your own.

Example:

```json
{"name": "Savita More", "email": " Savita.More@satara.example.in", "sport": "Kho-Kho", "assistant": null}
```

is saved as

```json
{"name": "Savita More", "email": "savita.more@satara.example.in", "sport": "kho-kho", "assistant": null, "language": "hi"}
```

`GET /coaches` is ready. The server listens on `process.env.PORT`. You may use `zod`.
