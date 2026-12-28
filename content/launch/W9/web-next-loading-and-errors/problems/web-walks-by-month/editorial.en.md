## Around the slow part, and only that

`Suspense` draws a line around a part that may come later. Everything outside it is sent at once. So the question is always: what does the visitor already have a right to? The heading depends only on the address, and the links are always the same. Only the walks have to wait.

```tsx
<Suspense key={month.id} fallback={<p>Asking the guide…</p>}>
  <WalkList month={month.id} />
</Suspense>
```

If the line is drawn too wide, around the whole page, the fallback takes the links away too, and somebody who has clicked on the wrong month has to wait for it.

## Why the old walks stay

A click on a `<Link>` changes the page in a **transition**. In a transition React avoids going back from something to nothing: if a boundary already shows its content, React leaves it there until the new content is ready. Often that is pleasant, because the page does not flicker.

Here it is wrong. The walks of May under a click on June look like an answer, and like the wrong one.

## A new boundary for each month

A `key` tells React who somebody is. With `key={month.id}` the boundary of June is not the boundary of May with other content; it is another one. A new boundary has shown nothing yet, so there is nothing to keep, and it begins with its fallback.

The key has to be on the `Suspense`. On `WalkList`, inside, it makes the list new, but the boundary around it is still the old one, and it is the boundary that decides.

## When to use which

- The new content **replaces** something else (another month, another person): use a key, and show that it is on its way.
- The new content is **nearly the same** (one letter more in a search field): leave the key out, keep the old list, and perhaps make it paler for a moment.

## Common mistakes

- **Trusting `loading.tsx` here.** It works when one comes to the page. When only the part after `?` changes, the page stays the same, and it is not shown again.
- **A key that is new at every drawing**, such as a random number. Then the fallback flashes also when nothing has changed.

[[code-tabs]]
