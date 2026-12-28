On an old phone the front page of Nadipur Today says `Loading the front page…` for a long time. Search engines and readers without scripts see nothing else. The whole page is one client component, `app/page.tsx`. It loads the stories from `/api/front` when it is already in the browser.

There is a second trouble. Stories can hold the phone number of the person who gave the tip. The paper promised never to show it. No number is on the screen, and still anyone who looks can find them.

**Bring the front page to the server, from `app/page.tsx` on, and mend `app/api/front/route.ts`.** You may add files, in `components/` for example.

**What must be true afterwards**

- The HTML that the server sends for `/` holds all seven stories, with their full text. `Loading the front page…` is not in it.
- No phone number of a tipster reaches the browser in any form: not in the HTML, not in the data that React gets with it, not in a script, not from an address of the site.
- `lib/stories.ts` and `lib/set-text.tsx` are newsroom files: one knows the numbers, the other is our heavy typesetter. Neither may run in a browser. If one does, it marks the page: `<html data-newsroom="open">`.
- The title in the browser's tab is `Front page | Nadipur Today`.
- `/api/front` still answers for the village radio, with status 200 and the same JSON: `{"stories": […]}`, newest first, each with `id`, `title`, `ward`, `time`, `text`. Where there is a tip, `tip` still has its `credit`. Only `phone` is gone.

**What the page does today, and still has to do**

- Each story is an `<article>`: title, ward and time (`Ghat, 08:50`), the text as `setText()` sets it, and `Tip: Harish, boatman` if there is a tip.
- **Ward** shows only the stories of that ward, or `All wards`. The count above follows: `7 stories`, `1 story`, `No stories from Tekdi today`.
- **Normal text** and **Large text** change the size of the stories: the box around them has the classes `stories large` when it is large. The pressed button has `aria-pressed="true"`, the other `"false"`.
- The two do not disturb each other: who reads in large text and chooses another ward goes on in large text. Neither loads the page again.

Example: on `/`, press **Large text**, then choose Ghat. There are `2 stories`, in large text: Ferry engine fails in midstream, River falls below the lower steps.
