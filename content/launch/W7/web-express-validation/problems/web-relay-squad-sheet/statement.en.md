Schools send their relay squads to the meet office, typed by hand or from the school's own software. **Finish `POST /squads` in `server.js`.** `GET /squads`, the list of saved squads, is ready. The server listens on `process.env.PORT`.

```json
{"school": "Hill View School", "runners": [{"name": "Devika", "bib": 41}, {"name": "Fathima", "bib": 42}, {"name": "Merin", "bib": 43}, {"name": "Sneha", "bib": 44}]}
```

- `school`, `name`: a text, not empty. `bib`: a whole number, 1 to 999.
- `runners`: 4 to 6 runners. No bib comes twice.
- A field the sheet does not have is a fault. Inside a runner it is fine: save only `name` and `bib`.

**All right:** `201` and `{"id": 1, "school": …, "runners": […]}`. Ids go 1, 2, 3…

**Anything wrong:** `400`, nothing is saved, and **every** wrong place is told once, in any order, with words of your own:

```json
{"errors": [{"at": "runners[2].bib", "message": "A bib is a whole number"}]}
```

| Fault | `at` |
|---|---|
| wrong or missing field | `school`, `runners`, `runners[0].name` |
| too few or too many runners | `runners` |
| a runner that is no object | `runners[1]` |
| a bib that stood earlier in the list | the later one: `runners[3].bib` |
| a field the sheet does not have | its name: `coachName` |
| no body, or a list as the body | `body` |

If a sheet has other faults too, a bib given twice may wait for the next try. You may use `zod`.
