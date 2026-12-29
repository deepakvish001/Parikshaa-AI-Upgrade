**Repair `app/go/[code]/page.tsx` so that a short code such as `/go/CP7` leads to its trek's page.** Today every code says `The code book is locked away`, although the book is open. `trekOfCode(code)` in `lib/codes.ts` is ready: it gives the last part of the trek's address, or `null` when no poster has the code. It fails while the book is locked away.

| What happens | Answer |
|---|---|
| The code is known, `/go/CP7` | Status 307, and `location` is `/treks/chandni-pass` |
| No poster has the code, `/go/ZZ9` | Status 404, with the ready `not-found.tsx`: `No poster has this code` |
| The book is locked away, any code | Status 200, the heading `The code book is locked away`, and a link `See all treks` to `/treks` |

- Capitals and small letters are the same: `/go/cp7` leads to Chandni Pass too. In the book the codes are in capitals.
- While the book is locked away nobody can know whether a code exists, so `/go/ZZ9` is then not a 404.
- As soon as the book is back, codes work again.
- The error's own message is for the office, not for visitors.

To try it: `POST /desk` with `{"locked": true}` locks the book away.
