At six in the morning the whole town opens the front page of Nadipur Today. Every visit reads everything anew, one thing after another, and nobody sees a word until the river office has answered: 100 ms today, seconds on a bad day.

**Make `/` ready for the morning**, in `app/page.tsx`, `app/desk/actions.ts` and `app/api/publish/route.ts`. You may add files.

| Part of the page | How fresh |
|---|---|
| **Top headlines**, the same for all readers | Read from the store once, then kept until a headline is published |
| The greeting and **Saved for later**, which belong to one reader | Read anew at each visit |
| **River** | Asked anew at each visit |

**Headlines are published through two doors**: the form at `/desk` (a server action), and `POST /api/publish`, which the printing house calls. After either of them, the very next visitor sees the new headline on top. That visit reads the store once, and the visits after it do not.

**One reader's name and saved list never reach anybody else**, neither one after the other nor when many ask at the same moment. A story that a reader has just saved is there at the next visit.

**The river holds nobody up.** The server sends the page in pieces. The first one has the greeting, the headlines, the saved list, and in the place of the river the text `Asking the river office…`. The answer follows and replaces it.

**What is on the page today stays**: `Good morning, Meera Joshi`, or `Good morning` when nobody is signed in. Five headlines, the newest first. `Nothing saved yet` for an empty list, and `Sign in to save stories` without a reader. `2.4 m at the ghat, falling` from the river office. `POST /api/publish` answers 201 with the headline.

**How you can see it**

- `GET /api/counts` tells what the stores have counted since the server started: `{"headlineReads": 1, "savedReads": 2, "riverAsked": 4}`. These are the right numbers after four visits to `/`: Meera, Irfan and two people not signed in.
- `<html data-first-piece="…">` holds the text that `<main>` had when the first piece had arrived.
- `/as/meera`, `/as/irfan` and `/as/lata` sign you in, `/as/nobody` signs you out.
- `POST /api/saved` with `{"title": "…"}` saves a story for the reader who is signed in.

The project has no Cache Components, so `"use cache"` does not work here.

Example: Irfan has read the page. The printing house sends `{"title": "Free bus rides on Sunday", "ward": "Tekdi"}`. Meera comes next. She sees that headline on top, her own two saved stories, and `headlineReads` is 2.
