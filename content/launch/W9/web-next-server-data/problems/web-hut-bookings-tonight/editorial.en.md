## A component that waits, and may fail

`Hut` is a small `async` component. The page draws three of them, and each asks for its own data. That keeps the page short, but a component that throws has nobody above it to catch the error here, so the whole page falls. The cure is to deal with the failure where it is expected: next to the `await`.

```tsx
let groups: string[] | null = null;
try {
  groups = await groupsTonight(hut.id);
} catch (error) {
  console.error(error);
}
```

After these lines nothing can fail any more. `groups` is `null` when there was no answer and a list when there was, and drawing is a plain choice between three cases.

## Empty is an answer

"Nobody is there" and "we do not know" ask for different things from the person who reads the page. The short `.catch(() => [])` looks neat, but it throws that difference away. The same is true of a shop whose list of orders is empty because the database is down.

## Why the try stands where it stands

It is tempting to write `try { return <Groups id={hut.id} /> } catch { … }`. That catches nothing. Writing `<Groups />` does not run `Groups`; it only makes a note that React should. React runs it later, when the `try` is long over. A `try` helps only around the `await` itself.

## Words for people, words for the log

The error says which channel and which relay. That is useful to the person who repairs the radio, so it goes to the server's log with `console.error`. The visitor gets a sentence that says what it means for them.

## Common mistakes

- **One `try` around everything in the page.** Then one silent hut hides the two that answered.
- **Drawing nothing for an empty list.** A name with an empty space under it looks like a page that is still loading.
- **Testing only `if (groups)`.** An empty list counts as true in JavaScript, so ask for its `length`.

[[code-tabs]]
