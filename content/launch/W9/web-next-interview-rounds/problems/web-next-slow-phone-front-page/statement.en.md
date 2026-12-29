**Bring the front page to the server, starting from `app/page.tsx`, and mend `app/api/front/route.ts`.** You may add files, for example in `components/`. Today the whole page is one client component that loads the stories from `/api/front` in the browser, so old phones, search engines and readers without scripts see only `Loading the front page…`. Also, stories can hold the phone number of the tipster; it is not on screen, but anyone who looks can find it.

**What must be true afterwards**

- The HTML the server sends for `/` holds all seven stories with their full text. `Loading the front page…` is not in it.
- No tipster's phone number reaches the browser in any form: not in the HTML, not in the data React gets with it, not in a script, not from any address of the site.
- `lib/stories.ts` and `lib/set-text.tsx` are newsroom files: one knows the numbers, the other is a heavy typesetter. Neither may run in a browser. If one does, it marks the page: `<html data-newsroom="open">`.
- The browser tab title is `Front page | Nadipur Today`.
- `/api/front` still answers for the village radio, with status 200 and the same JSON: `{"stories": […]}`, newest first, each with `id`, `title`, `ward`, `time`, `text`. Where there is a tip, `tip` still has its `credit`. Only `phone` is gone.

**What the page does today and must still do**

- Each story is an `<article>`: title, ward and time (`Ghat, 08:50`), the text as `setText()` sets it, and `Tip: Harish, boatman` if there is a tip.
- **Ward** shows only that ward's stories, or `All wards`. The count above follows: `7 stories`, `1 story`, `No stories from Tekdi today`.
- **Normal text** and **Large text** change the story size: the box around the stories has the classes `stories large` when large. The pressed button has `aria-pressed="true"`, the other `"false"`.
- The two do not disturb each other: a reader in large text who chooses another ward stays in large text. Neither loads the page again.

Example: on `/`, press **Large text**, then choose Ghat. There are `2 stories`, in large text: Ferry engine fails in midstream, River falls below the lower steps.
