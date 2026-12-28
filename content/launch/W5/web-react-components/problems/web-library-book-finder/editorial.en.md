## The idea

Every change of the text starts a new search, and searches do not come back in the order they were sent. So each search gets a number, and only the newest number may touch the page. Typing, `Escape` and reserving all change the text, so they all go through one function.

## Step by step

**1. One state for the search.** It is in one of five kinds, and only `found` has books:

```tsx
type Search =
  | { kind: "start" } | { kind: "searching" } | { kind: "failed" }
  | { kind: "found"; books: readonly Book[] }
  | { kind: "reserved"; title: string };
```

The open list and the status line follow from it. There is no `isOpen` that could disagree with the books.

**2. Number the changes.**

```tsx
const mine = ++latest.current;
const show = (result: Search) => {
  if (mine === latest.current) setSearch(result);
};
```

The number is in a ref: the page does not show it, and an old search must read today's number, not the one from its own draw. It goes up **before** the test for an empty text. Then `Escape` makes a search on its way old too.

**3. Guard both ends.** `findBooks(next).then(…, …)` calls `show` for books and for a failure.

**4. Count "none" as a place.** Three options give four places. We go round in `books.length + 1` places and take one off, so `-1` means none.

**5. Keep the focus.** The active option is only named by `aria-activedescendant`. A mouse press would move the focus, so the option stops it with `preventDefault` in `onMouseDown`.

## Common mistakes

- **Any answer is shown while the field has text.** The slow answer for `r` replaces the books for `river`.
- **Only good answers are guarded.** The failure of `atlas` arrives late and closes the list of `atlas of`.
- **Emptying the field does not count as a change.** After `Escape` the last search comes back and opens the list under an empty field.
- **The active place is kept for a new text.** The second option of the old list is now another book, and `Enter` reserves it unasked.

## The whole solution

[[code-tabs]]
