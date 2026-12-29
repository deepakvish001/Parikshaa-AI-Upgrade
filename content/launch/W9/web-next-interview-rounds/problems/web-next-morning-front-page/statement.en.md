**Make the front page `/` ready for heavy morning traffic**, in `app/page.tsx`, `app/desk/actions.ts` and `app/api/publish/route.ts`. You may add files. Today every visit reads everything anew, one thing after another, and nothing shows until the river office has answered (100 ms today, seconds on a bad day).

| Part of the page | How fresh |
|---|---|
| **Top headlines**, the same for all readers | Read from the store once, then kept until a headline is published |
| The greeting and **Saved for later**, which belong to one reader | Read anew at each visit |
| **River** | Asked anew at each visit |

**Headlines are published through two doors**: the form at `/desk` (a server action) and `POST /api/publish`, called by the printing house. After either, the very next visitor sees the new headline on top. That visit reads the store once; later visits do not.

**One reader's name and saved list never reach anybody else**, not one after the other and not when many ask at the same moment. A story just saved is there at the next visit.

**The river holds nobody up.** The server sends the page in pieces. The first has the greeting, headlines, saved list and, in place of the river, the text `Asking the river office…`. The answer follows and replaces it.

**What is on the page today stays**: `Good morning, Meera Joshi`, or `Good morning` when nobody is signed in. Five headlines, newest first. `Nothing saved yet` for an empty list, and `Sign in to save stories` without a reader. `2.4 m at the ghat, falling` from the river office. `POST /api/publish` answers 201 with the headline.

**How you can see it**

- `GET /api/counts` tells what the stores have counted since the server started: `{"headlineReads": 1, "savedReads": 2, "riverAsked": 4}`. These are right after four visits to `/`: Meera, Irfan and two not signed in.
- `<html data-first-piece="…">` holds the text `<main>` had when the first piece arrived.
- `/as/meera`, `/as/irfan` and `/as/lata` sign you in, `/as/nobody` signs you out.
- `POST /api/saved` with `{"title": "…"}` saves a story for the signed-in reader.

The project has no Cache Components, so `"use cache"` does not work here.

Example: Irfan has read the page. The printing house sends `{"title": "Free bus rides on Sunday", "ward": "Tekdi"}`. Meera comes next: she sees that headline on top and her own two saved stories, and `headlineReads` is 2.
