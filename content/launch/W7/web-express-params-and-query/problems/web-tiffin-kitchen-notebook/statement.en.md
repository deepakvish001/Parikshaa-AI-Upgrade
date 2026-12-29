**In `server.js`, make a cook's whole notebook of menus and notes readable.** Notes have sections, with pages or more sections inside, to any depth; today only notes exactly two names deep open. The notebook is in `notebook.js`, which you cannot change. There an object is a section and a text is a page.

| Request | Status | Answer |
|---|---|---|
| `GET /menus` | `200` | all of `menus`, as now |
| `GET /menus/monday` | `200` | the menu of that day |
| `GET /menus/sunday`, not in `menus` | `404` | `{"error": "No such day"}` |
| `GET /notes` | `200` | the names in the notes: `{"names": ["masala", "portions", "gas"]}` |
| `GET /notes/masala/garam`, a section | `200` | the names in it: `{"names": ["ratio", "roasting"]}` |
| `GET /notes/gas`, a page | `200` | its text: `{"text": "…"}` |
| a name that is not there, at any depth | `404` | `{"error": "Not in the notebook"}` |

- Names come in the order of `notebook.js`. An empty section gives `{"names": []}`, and an empty page `{"text": ""}`.
- Below a page there is nothing: `/notes/gas/price` is a `404`.
- Only what Vandana wrote is there. `/notes/constructor` is a `404`, and so is `/menus/constructor`.
- A name may hold a space or a `/`. The page "1/2 plate" is asked for as `/notes/portions/1%2F2%20plate`.

**Example.** `GET /notes/portions/rice` answers:

```json
{"text": "120 g dry for one tiffin"}
```
