A trip page of Nagpur's airport bus needs two offices: the **seats office** knows what is free, the **news office** what is wrong on the road. **Write `GET /trips/:id` in `server.js`.** It listens on `process.env.PORT`; you may use `express`.

`offices.js`, which you cannot change, exports `SEATS_URL` and `NEWS_URL`:

- `GET {SEATS_URL}/trips/A1-0630` answers `{"total": 40, "free": 7}`, or `404` for a trip that does not exist.
- `GET {NEWS_URL}/trips/A1-0630` answers a list of texts, `[]` when all is well.

Our `200`:

```json
{"trip": "A1-0630", "seats": {"total": 40, "free": 7}, "news": ["Wardha Road: one lane closed"], "missing": []}
```

- **Ask both offices at the same moment.** `offices.js` writes in the log how many offices are at work.
- **The news office fails:** still `200`, with `"news": null` and `"missing": ["news"]`, so that nobody reads "no news" where we do not know. To fail is: a status other than `200`, an answer that is not JSON, a broken line, or no whole answer after `process.env.NEWS_MS` milliseconds.
- **The seats office fails**, in one of the first three ways: `502` and `{"error": "The seats office does not answer"}`, whatever the news office says. The seats office is never late.
- **No such trip:** `404` and `{"error": "No such trip"}`, whatever the news office says.

One bad answer must never stop the server.
