At the club's gate hangs a board with yellow letters. It asks the site at `/api/next-trek` for the next trek. The board is a small program: it cannot read a page, it wants JSON. Today it gets a friendly greeting and shows `NO SIGNAL`.

**Finish `app/api/next-trek/route.ts`** so that `GET /api/next-trek` answers with the next trek. `nextTrek()` in `lib/next-trek.ts` gives it and is ready.

The answer has the status `200` and says of itself that it is JSON (`content-type: application/json`). Its body is:

```json
{"name": "Moonal Ridge", "day": "Sunday", "seats": 4}
```

The office changes the trek during the day. Each answer holds what `nextTrek()` says at that moment.

When it works, the board on the first page shows `Moonal Ridge, Sunday, 4 seats`.
