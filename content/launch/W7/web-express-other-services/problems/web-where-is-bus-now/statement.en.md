At a Pune stop everybody asks where bus 1807 is now. A GPS company knows. **Write `GET /buses/:no/place` in `server.js`.** It listens on `process.env.PORT`; you may use `express`.

The company is `gps-company.js`, which you cannot change. It exports `GPS_URL`. Ask `GET /vehicles/1807` there, with our key from `process.env.GPS_KEY` in the header `X-Api-Key`:

```json
{"vehicle": "1807", "lat": 18.5308, "lng": 73.8475, "at": "2026-12-28T08:41:00+05:30"}
```

We answer `GET /buses/1807/place` with `200` and

```json
{"bus": "1807", "lat": 18.5308, "lng": 73.8475, "seenAt": "2026-12-28T08:41:00+05:30"}
```

| What the company does | Status | Our answer |
|---|---|---|
| Says `404` | `404` | `{"error": "No such bus"}` |
| Is late | `504` | `{"error": "The GPS company is late"}` |
| Anything else that is not a good answer | `502` | `{"error": "The GPS company has a problem"}` |

- **Late:** their whole answer is not here after `process.env.TIMEOUT_MS` milliseconds.
- **A good answer** has status `200` and is JSON, with numbers in `lat` and `lng` and a text in `at`. A line that breaks is not a good answer.
- `:no` may hold any letters. `1807?x` is not bus 1807: the company has no such bus.
- **The key is a secret.** It must never be in an answer of ours or in the log. The company's own error texts may contain it.
