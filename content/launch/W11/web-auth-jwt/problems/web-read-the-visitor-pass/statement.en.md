A housing society's app gives every visitor a pass: one long text in three parts, with a dot between them. The committee wants to know what stands in it, and whether it says too much. **Write the two functions in `read.js`.**

The three parts are the header, the payload and the signature. The first two are JSON objects, written as UTF-8 and then in base64url (letters, digits, `-` and `_`).

| Function | Gives |
|---|---|
| `readPass(text)` | `{header, payload}`, both as objects, or `null` |
| `privateIn(payload)` | a list of those names in the payload that `privateNames` in `private.js` holds too |

`server.js` uses both. `POST /passes/read` with `{"pass": "…"}` answers `200`:

```json
{
  "header": {"alg": "HS256", "typ": "JWT"},
  "payload": {"name": "Kabir", "flat": "B-204", "phone": "00000 12345"},
  "private": ["phone"]
}
```

- A name in any script, and an emoji, comes out as it was written.
- `readPass` gives `null`, and the route answers `400`, when the value is not a text, has fewer or more than three parts, or when the header or the payload is not a JSON object. A list, a number and `null` are not objects here.
- Do not judge the signature: a pass with a wrong one is read just the same.
- `privateIn` looks at names, never at values. The order is free. Nothing private: `[]`.

To try it, `POST /practice/pass` with `{"claims": {"name": "Kabir"}}` makes a pass with that payload. The only package is `express`. The server listens on `process.env.PORT`.
