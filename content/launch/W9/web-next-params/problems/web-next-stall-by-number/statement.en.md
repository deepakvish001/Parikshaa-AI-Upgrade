The home page of the handloom fair links to `/stalls/7`, `/stalls/31`. But whichever link you click, you land at the Wardha Khadi Bhandar.

One file serves all these addresses. A folder with **square brackets** in its name, such as `app/stalls/[id]`, fits any text at that place of the address. Next.js gives the page that text in `params`:

- `params` is a **promise**, so the page is `async` and waits: `const { id } = await params;`
- the value is always **text**. For `/stalls/7`, `id` is `"7"`, not the number 7.
- its type is `{ params: Promise<{ id: string }> }`

**Finish `app/stalls/[id]/page.tsx`.** It shows the stall whose number is in the address.

- `getStall(id)` in `lib/stalls.ts` takes a number, and gives the stall or `undefined`.
- The main heading is the stall's own number and name, like `Stall 7: Wardha Khadi Bhandar`. Its `sells` and `row` stand under it, as now.
- `/stalls/007` shows the same page, also with `Stall 7: …` in the heading.
- When no stall has the number, or it is no number at all, the heading is only `No stall has this number`.

**Example.** `/stalls/19` shows `Stall 19: Kullu Shawls`, `Shawls, caps and mufflers` and `Row B`. `/stalls/5` shows `No stall has this number`.

The class `stall` draws the box.
