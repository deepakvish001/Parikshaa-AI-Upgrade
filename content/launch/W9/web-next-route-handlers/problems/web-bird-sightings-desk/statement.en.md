**Finish `POST` in `app/api/sightings/route.ts` so that it adds only good bird sightings.** Today it believes everything it is sent. `GET`, the page `/sightings` and `lib/sightings.ts` are ready.

A good request looks like this:

```json
{"bird": "Snow pigeon", "count": 6}
```

- The answer is `201` with the sighting as added: `{"id": 3, "bird": "Snow pigeon", "count": 6}`. The page shows it at the next visit.
- `bird` is a text that is not empty. Spaces at its ends are cut off.
- `count` is a whole number from 1 up. The text `"6"` is not a number.
- If a field is wrong or missing, the answer is `400` with an entry for **each** wrong field and no other: `{"errors": {"bird": "…", "count": "…"}}`. The words are yours.
- If the body is not JSON, or not a JSON object, the answer is `400` with `{"errors": {"body": "…"}}`.
- After a `400` nothing has been added.
- Only `bird` and `count` are taken from the sender. Anything else sent, such as an `id`, is left out.
