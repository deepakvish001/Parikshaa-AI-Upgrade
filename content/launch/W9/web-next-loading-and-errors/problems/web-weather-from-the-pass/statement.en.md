**Finish three files so that the page `/weather`, which asks a weather post, handles its three failures.** Today each gives an empty page.

**`app/weather/page.tsx`.** By night the post is closed. `askPost()` in `lib/post.ts` then answers `{"open": false, "opensAt": "6:00"}`. That is an ordinary answer: under the heading `Weather at the pass` stands `The post opens at 6:00`, and no button.

**`app/weather/error.tsx`.** When the line is down, `askPost()` fails. The page then shows the heading `The line to the post is down` and a button `Try again`. The club's green bar with its links stays.

- The button asks the post again. When the line is repaired, the weather appears without a page reload.
- When the line is still down, the message stays and one can try again.
- The error's own message is for the office only.

**`app/global-error.tsx`.** The root layout reads the line in the green bar. If that fails, no page of the site can be drawn and no `error.tsx` helps. Show a whole page of its own, in English (`lang="en"`), with the heading `Our site has a problem` and a button `Try again`, which brings the site back once the fault is gone.

To try it: `POST /desk` with `{"line": "down"}`, `{"open": false}` or `{"board": "fallen"}`.
