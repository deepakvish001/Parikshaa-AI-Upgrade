Sellers fill in a form with a scan of the cover and, if they like, one of the back. The first version believes everything and leaves files lying about. **Write `form.js` anew:** its default export answers `POST /listings`.

All else is given and read-only. `req.body` holds the bytes of the whole form (`multipart/form-data`). `save` and `remove` in `disk.js`, `kindOf` in `kinds.js`, `add` in `listings.js` and `LIMIT` in `settings.js` do what their comments say.

The fields are `title` (a text, not only spaces), `price` (digits only), `cover` (a file) and `back` (a file, may be missing). A browser sends a file nobody chose as a file **without a name and without bytes**: that counts as missing.

| What is wrong | Answer |
|---|---|
| it cannot be read as a form | `400` `{"error": "Not a form"}` |
| a field is missing or not as above, also a text for a file or a file for a text | `400` `{"error": "Bad field", "field": "title"}` |
| a file has more than `LIMIT` bytes | `413` `{"error": "Too big", "field": "back"}` |
| `kindOf` does not know its bytes | `415` `{"error": "Not a scan", "field": "back"}` |
| `add` throws the code `STALL_FULL` | `409` `{"error": "The stall is full"}` |
| any other error of `save` or `add` | `500` `{"error": "Not saved"}` |

Look at the fields in the order above and name the first wrong one; for a file, size before kind.

Else `201` and what `add` gives back:

```json
{"id": 1, "title": "Rail exam guide", "price": 120,
 "cover": {"file": "…", "label": "front.gif", "type": "image/gif", "bytes": 12},
 "back": null}
```

- `file` is the name on the disk. You make it, new for each scan. The caller's file name is only the `label`.
- **All or nothing:** after any refusal or error, when the answer goes out, no file of this form lies in the folder, and none comes later.

The server listens on `process.env.PORT`. You may import `express` and what Node itself has.
