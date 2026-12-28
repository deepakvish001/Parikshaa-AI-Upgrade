A camp has three kinds of boards. The rules are **printed** once. The list of camps is **pinned up** and looked at again now and then. The number of people waiting is **called out** when somebody asks. The site mixes them up: the queue says `3 people are waiting` all day, and the rules are read anew for each visitor.

Change the three pages. Their texts stay as they are.

| Page | When it is drawn | Its other name |
|---|---|---|
| `/rules` | when the site is built, and never read again | SSG |
| `/camps` | when the site is built, and again when the kept one is older than **an hour** | ISR |
| `/queue` | the number: for **every** visit | SSR |

`lib/camp.ts` counts how often each book is read, and `/api/reads` shows it. An answer that may be kept for an hour says so in its header: `cache-control` holds `s-maxage=3600`.

**Example.** The site has just been started. `/rules` is opened twice, and `/api/reads` still has `"rules": 0`. Then `/queue` says `3 people are waiting`. One more person comes (a `POST` to `/api/queue`), and the next visit says `4 people are waiting`.

This project works without `cacheComponents`, like most projects that exist today. So a page says for itself how it is drawn.
