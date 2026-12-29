**After signing in, bring the reader back to the page they were going to.** Signed-in readers can see old papers such as `/archive/ghat`, but today after signing in they land on the front page. Put the rule about addresses into `lib/come-back.ts`. Use it in the archive page, the sign-in page, its form and `app/actions.ts`.

- Without a session, an archive page sends the reader to `/sign-in?next=…`. `next` holds the path and the whole query of the page.
- After **Sign in** they are at exactly this address, also when the first password was wrong.
- A reader already signed in who opens `/sign-in` goes on at once, by the same rule.

Anyone can send a link to our sign-in page, so `next` may lead only to a page of **our own site**. Otherwise the reader goes to `/`:

| `next` | Goes to |
|---|---|
| `/archive/tekdi` | `/archive/tekdi` |
| missing, empty or given twice | `/` |
| `https://other.example`, `javascript:alert(1)` | `/` |
| `//other.example`, `/\other.example` | `/` |
| a slash, a tab, then `/other.example` | `/` |

To try it, sign in as `meera@nadipur.example` with `river-boat-lamp`.

**Example:** Meera opens `/archive/ghat?year=1998&page=2`, signs in, and reads "The first ferry after the flood" at `/archive/ghat?year=1998&page=2`.
