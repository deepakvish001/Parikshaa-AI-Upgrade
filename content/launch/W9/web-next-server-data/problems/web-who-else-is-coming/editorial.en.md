## Start the question, do not wait for it

`await walkersOf(slug)` in the page stops the whole page. Without `await`, the call still sends the question, and what we hold is a promise:

```tsx
const fellows = fellowsOf(slug);
```

The page can now be drawn to its end. Only one place needs the answer, and it stands inside a `Suspense`. So the server sends the heading, the facts and the fallback at once, keeps the connection open, and sends the list as soon as the office has found it.

## A promise as a prop

The checkbox needs state, so the list is a client component. React can hand it the promise itself. `use(fellows)` says: "I need this value now". If it is not there, React shows the fallback and comes back later. In the browser the promise is fulfilled by the same answer that carries the page; no second request is made.

The promise must be made on the server, or at least outside the component that uses it. A promise made while a client component is being drawn is a new one each time, and the wait never ends well.

## What crosses the line

Everything in the promise is written into the page, just like any other prop. The type `Promise<Fellow[]>` does not remove a phone number; it only does not mention it. So `fellowsOf` builds new objects with three fields, on the server, before the promise leaves.

The failure is dealt with there too. If the promise itself failed, `use` would throw in the browser, and without an error boundary the visitor would lose the whole page. As `null` it is one more case to draw.

## Another way

An `async` server component inside the `Suspense` can await the list and give a client part the finished, trimmed array. The visitor sees the same. The promise as a prop is handy when the client component stands high up, or when several parts want the same answer.

## Common mistakes

- **`Suspense` around a value that is already there.** If the page awaits first, the fallback is never seen.
- **`Suspense` around the whole page.** Then the first thing that arrives is only the word "Asking".
- **Calling `use` in the page.** The page is a server component; there you simply await, in a part of its own.

[[code-tabs]]
