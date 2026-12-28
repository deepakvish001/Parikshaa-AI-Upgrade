The page `/weather` asks the weather post on the pass. Three things can go wrong, and today a visitor gets an empty page each time. **Finish these files:**

**`app/weather/page.tsx`.** By night the post is closed. `askPost()` in `lib/post.ts` then answers `{"open": false, "opensAt": "6:00"}`. That is an ordinary answer: under the heading `Weather at the pass` stands `The post opens at 6:00`, and no button.

**`app/weather/error.tsx`.** When the line is down, `askPost()` fails. The page then shows the heading `The line to the post is down` and a button `Try again`. The club's green bar with its links stays.

- The button asks the post again. When the line is repaired, the weather appears without the page being loaded again.
- When the line is still down, the message stays, and one can try once more.
- What the error itself says is for the office only.

**`app/global-error.tsx`.** The line in the green bar is read by the root layout. If that fails, no page of the site can be drawn, and no `error.tsx` helps. Show a whole page of its own, in English (`lang="en"`), with the heading `Our site has a problem` and a button `Try again`, which brings the site back once the fault is gone.

To try it: `POST /desk` with `{"line": "down"}`, `{"open": false}` or `{"board": "fallen"}`.
