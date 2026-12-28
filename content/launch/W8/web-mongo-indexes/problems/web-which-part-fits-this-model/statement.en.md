At the counter two questions come all day: "what have you got for a Redmi Note 13?" and "where is that display, the blue one?" Both searches give the right parts, and both go through all 900 parts of the shop for it.

**Rewrite `parts.js`** so that a search looks only at what it gives. The other files are ready. A part, as every answer shows it:

```json
{"_id": "P-0002", "name": "Folder display 6.7 inch (green)", "fits": ["Vivo A18", "Oppo Note 13"], "price": 830}
```

| Function | Used by | Gives |
|---|---|---|
| `partsFor(model)` | `GET /parts?model=Vivo A18` | the parts with exactly this model in `fits`, by `_id` |
| `partsWith(text)` | `GET /parts?word=disp` | the parts whose name has a word that **begins** with the text, by `_id` |
| `addPart(part)` | `POST /parts` | the part, as it came |
| `renamePart(_id, name)` | `PATCH /parts/P-0002` | the part with its new name, or `null` (`404`) |

- Words are what stands between two spaces: `(green)` and `6.7` are words. Capital or small letters make no difference. Each sign typed means itself.
- You may keep more fields in the documents, but no answer shows them.
- `prepare()` runs at **every** start, before the first request. The parts are in the collection by then.

`GET /meter` tells what the request before it cost. For a search that gives `n` parts, up to 100: `looked` (documents) at most `n`, `keys` (entries read in indexes) at most `2n + 10`.
