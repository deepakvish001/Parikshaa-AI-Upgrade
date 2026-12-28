## The idea

A growing list looks like a list and a button. In truth the component must remember four things: the rows so far, the last page that really came, whether more pages follow, and what the button is doing now. Mix two of them up and it goes wrong only sometimes, which is the worst kind of wrong.

## Step by step

**1. The next page follows from the last one that came.**

```tsx
const next = await donorPage(page + 1);
…
setPage(page + 1);
```

The page number moves on only after the answer. If page 2 fails, `page` is still 1, and the next press asks for page 2 again without any extra code.

**2. One word for the button.** `step` is `"ready"`, `"waiting"` or `"failed"`. At the start of `more` it becomes `"waiting"`, which also takes the old error away. The names are not touched, so they stay on the page.

**3. Add only who is new.**

```tsx
const fresh = next.donors.filter((donor) => !donors.some((old) => old.id === donor.id));
```

The server cuts pages from the roll as it is now. After one new gift, the person who closed page 1 opens page 2. The `id` says who somebody is. A name does not: there are two people called Meera Nair.

**4. Take the reader along.** The effect puts the focus on the first new row, which has `tabIndex={-1}`: code can focus it, the Tab key does not stop there. A person with a keyboard or a screen reader goes on reading exactly where the new names begin. This also saves the focus when the last page takes the button away.

## Common mistakes

- **Counting the page up before the answer.** A failed page is then skipped, and four people are missing.
- **Working out the page from the number of rows.** After a repeated row was left out, `donors.length / 4` is not whole, and the same page comes again.
- **No guard while waiting.** Two quick presses ask twice. Either return early or set `disabled`.
- **Emptying the list while loading.** The page jumps and the reader loses their place.

## Worth knowing

Many servers take "give me what comes after id 207" instead of a page number. New gifts then shift nothing, and no row comes twice.

## The whole solution

[[code-tabs]]
