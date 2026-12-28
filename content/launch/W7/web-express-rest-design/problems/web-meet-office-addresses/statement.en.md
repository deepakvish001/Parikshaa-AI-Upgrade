The office of a district sports meet has an API that grew by one address a day. Each address is an order ("get this", "add that"), so nobody can guess the next one, and even a mistake is answered with `200`. **Rewrite the routes in `server.js`** to the addresses below. The register is `register.js`, which you cannot change. The server listens on `process.env.PORT`.

| Today | Wanted | Answer |
|---|---|---|
| `GET /getEvents` | `GET /events` | `200`, all the events |
| `GET /getEvent?id=…` | `GET /events/:id` | `200`, the event |
| `GET /getAthletes?event=…` | `GET /events/:id/athletes` | `200`, the athletes of this event |
| `POST /addAthlete?event=…` | `POST /events/:id/athletes` | `201`, the new athlete, and `Location` |
| `GET /getAthlete?bib=…` | `GET /events/:id/athletes/:bib` | `200`, the athlete |

- No such event: `404` at every address with `:id` in it, for reading and for adding.
- An event that nobody has entered yet: its athletes are `200` and `[]`.
- A bib that nobody wears, or that belongs to **another** event: `404`.
- These `404` answers are `{"error": "..."}`, in words of your own.
- The five old addresses are gone: `404`.

The bodies sent to you are always right. Things and lists go out as the register gives them.

**Example.** `POST /events/shot-put-boys/athletes` with `{"name": "Irfan Nadaf", "school": "Town School, Navalgund"}` gives `201`, the header `Location: /events/shot-put-boys/athletes/57`, and

```json
{"bib": 57, "eventId": "shot-put-boys", "name": "Irfan Nadaf", "school": "Town School, Navalgund"}
```
