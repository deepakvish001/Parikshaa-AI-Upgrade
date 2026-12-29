**Make the home page of trek leaders open, wherever the site runs.** It works on the author's laptop, but on the real site nothing answers at `localhost:3000`. The API at `/api/leaders` works, and the club's app uses it. You may change `app/page.tsx`, `app/api/leaders/route.ts` and `lib/leaders.ts`. The roster comes from `readRoster()` in `lib/roster.ts`, which is ready.

- The page has one `<li>` for each leader, like `Tashi Dorje (Upper Kheri), 67 treks`.
- `GET /api/leaders` goes on answering as it does today: a list of `{"name", "village", "treks"}`.
- Both follow the same rules: a leader who is away is left out, and the one with the most treks comes first. The rules should be written in **one place**, so that the two can never differ.
- The office marks leaders as away, or back, during the day. The next visit to the page shows it.
- The leaders are already in the HTML that the server sends.
- Phone numbers are for the office alone. Neither the page nor the API gives them out.
