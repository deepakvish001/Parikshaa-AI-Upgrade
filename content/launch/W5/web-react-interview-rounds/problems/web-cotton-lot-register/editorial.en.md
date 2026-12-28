## The idea

A person can change seven things on this page: three filters, the sort, the size of a page, the page and the ticks. Keep those and nothing else. The list, the page, the count, the state of the head box and the line about the truck are all worked out in each drawing, always in one direction: **filter, sort, cut**.

## Step by step

**1. The list.** `filter` gives a new array, so it may be sorted without touching the register:

```tsx
if (sort) list.sort((a, b) => compare(a, b, sort.column) * (sort.down ? -1 : 1));
```

`sort` keeps equal ones in their order. Turning the sign for down keeps that too. No sort at all is the register's own order.

**2. Where is the page?** Do not keep the page's number, but `first`, the place of its first lot. Number 3 means something else with every size; the lot does not. Changing the size is then one line:

```tsx
setFirst(first - (first % next));
```

**3. Ticks by lot number.** A `Set` of numbers knows nothing of pages or filters, so nothing can disturb it. The head box compares the lots on this page with the set. A press adds or removes just those.

**4. The ends.** A `disabled` button loses the focus under your finger. `aria-disabled` only says it, so the press must check it too.

## Common mistakes

- **`reverse()` for down.** Equal lots are turned round as well.
- **Keeping the page's number.** From `11 to 15` you land on `41 to 47`.
- **The head box begins a new set.** The ticks of other pages are gone, and nobody sees it but the count.
- **`disabled` on the last page.** Someone with a keyboard starts again at the top.

## In the interview

Spend five minutes on two lists: what a person changes, and what follows. Then filters with the count, pages, sort, ticks, in that order, for each works without the next. Leave the size and the ends for last. The interviewer looks at how few states you have, and asks what happens to ticks that are filtered away. Say it before they do.

## The whole solution

[[code-tabs]]
