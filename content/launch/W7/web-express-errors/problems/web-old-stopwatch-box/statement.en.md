At a sports meet, an old stopwatch box times the lanes. Its software, `stopwatch.js`, is from the days before promises, and one loose cable is enough to stop the whole server. **Mend `GET /lanes/:lane` and write `GET /lanes` in `server.js`.** You cannot change `stopwatch.js`, nor its data in `lanes.json`. The server listens on `process.env.PORT`.

From `stopwatch.js`:

- `lanes`: the numbers of the lanes, `[1, 2, 3, 4, 5]` here.
- `read(lane, done)`: after a moment it calls `done(error)` or `done(null, text)`. A clock whose button sticks calls `done` **twice**, with the same news. Only the first call counts.
- `toMs(text)`: `"12.48"` becomes `12480`. It throws if the text is no time, such as `"--.--"`.

| Request | Answer |
|---|---|
| `GET /lanes/1` | `200` and `{"lane": 1, "timeMs": 12480}` |
| the box reports an error, or its text is no time | `502` |
| a lane that is not in `lanes`, such as `/lanes/9` or `/lanes/abc` | `404` |
| `GET /lanes` | `200` and a list of all lanes, in the order of `lanes` |

- `502` and `404` come with `{"error": "..."}`, in your own words.
- In the list, a lane without a time has `null`, and the others keep theirs: `{"lane": 4, "timeMs": null}`.
- Whatever the box does, the server goes on.
