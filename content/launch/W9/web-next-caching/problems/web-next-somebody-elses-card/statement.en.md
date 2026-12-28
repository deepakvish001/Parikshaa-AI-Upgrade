"I opened my donor card and it said **Card of Ravi**." Six people wrote this today. The day before, somebody had made the page quick by keeping it. A kept function may not read cookies, so they found a way round that.

Put it right. Four files are yours: `app/card/page.tsx`, `lib/card.ts`, `lib/who.ts` and `app/api/card/route.ts`. Change them as you like. The page's texts stay.

- **Everybody sees only their own card**, by the key in the cookie `camp-key`. This also holds when many come at the same moment. Without a key, or with one that nobody has, the page says `Nobody has entered`.
- **One person's data is kept nowhere.** Each visit reads the card from the register. When the nurse adds a donation, the next look at the card counts it.
- **The next camps are the same for all.** They stay kept: once read, no later visit reads them again.
- **`GET /api/card`** gives the same card to the app as JSON, such as `{"name": "Asha", "group": "B+", "times": 3}`. Caches between the server and the phone must not store it: `cache-control` says `no-store`. Without a card the answer is `401` with `{"error": "…"}`.

`/api/reads` counts how often the camps were read. On `/enter` you become Asha or Ravi.

**Example.** After three visits to `/card`, by Asha, Ravi and Asha again, `/api/reads` answers `{"camps": 1}`, and nobody has seen another's name.
