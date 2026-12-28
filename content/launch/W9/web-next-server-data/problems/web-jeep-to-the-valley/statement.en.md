The club's office stands on a hill without a phone line. When someone opens the page of a trek, a jeep carries the page's questions to the valley and brings the answers back. All questions that are asked at the same time go in **one** trip. A question that is asked later needs another trip.

The page of a trek works, but the jeep goes four times for it. **Change `app/treks/[slug]/page.tsx`** so that it goes **twice**.

The four questions are in `lib/valley.ts`, which is ready: `trekCalled(slug)`, `leaderOf(leaderId)`, `weatherIn(village)` and `busTo(village)`.

- What the page shows stays as it is: for `/treks/chandni-pass` the heading `Chandni Pass`, the line `3 days, from Sarola`, and three `<li>`: `Leader: Kamla Negi`, `Weather: light snow`, `Bus: 6:15 in the morning`.
- Not every village has a weather post. `weatherIn` then fails, and today the whole page fails with it. Show `Weather: not known` instead, and the rest as usual.
- For a trek that nobody knows, such as `/treks/neel-valley`, the answer is still a 404, after **one** trip.

`GET /desk` tells how often the jeep has gone: `{"trips": 2}`. `POST /desk` starts the count from 0 again.
