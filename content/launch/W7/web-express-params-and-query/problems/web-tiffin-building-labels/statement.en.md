Every crate that leaves Annapurna Tiffins carries a label with the building and its gate. The kitchen's label page loads the buildings of an area, then opens the `link` of each one. No route answers those links yet. And people name buildings as they like, "Wing A/2" or "50% Tower": there the link itself is broken.

**In `server.js`, repair the `link` and add the address of one building.** The names are in `areas.js`, which you cannot change.

| Request | Status | Answer |
|---|---|---|
| `GET /areas/:area/buildings` | `200` | a list with `name` and `link` of each building of the area, in the order of `areas.js` |
| `GET /areas/:area/buildings/:building` | `200` | that building of that area, as it is in `areas.js` |
| either one, an area we do not have | `404` | `{"error": "No such area"}` |
| the second one, a building that this area does not have | `404` | `{"error": "No such building in this area"}` |

- `link` is the address of the second kind, beginning with `/areas/`. A `GET` on it opens that very building, whatever signs are in the two names.
- Two areas may have buildings of the same name. A name must match whole, letter for letter.
- An area without buildings gives `[]`.

**Example.** `GET /areas/Camp/buildings/Caf%C3%A9%20Row` asks for "Café Row":

```json
{"name": "Café Row", "gate": "Beside the bakery", "dabbas": 5}
```

The line that listens on `process.env.PORT` is there already.
