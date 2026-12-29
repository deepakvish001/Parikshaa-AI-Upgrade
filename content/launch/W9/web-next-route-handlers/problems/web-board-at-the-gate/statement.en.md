**Finish `app/api/next-trek/route.ts` so that `GET /api/next-trek` answers with the next trek as JSON.** A small board program at the gate asks this address; it cannot read a page. Today it gets a greeting and shows `NO SIGNAL`. `nextTrek()` in `lib/next-trek.ts` gives the trek and is ready.

The answer has the status `200` and says it is JSON (`content-type: application/json`). Its body is:

```json
{"name": "Moonal Ridge", "day": "Sunday", "seats": 4}
```

The office changes the trek during the day. Each answer holds what `nextTrek()` says at that moment.

When it works, the board on the first page shows `Moonal Ridge, Sunday, 4 seats`.
