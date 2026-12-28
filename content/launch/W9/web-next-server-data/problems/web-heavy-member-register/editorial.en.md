## Let everyone ask

There are two ways to stop asking four times. One is to ask at the top and hand the member down through every component. That works for one level; soon each component carries props that it only passes on, and the layout cannot hand anything to its page at all.

The other way is to let everyone ask, and to make asking cheap. That is what `cache` from React does:

```ts
export const getMember = cache(async (id: string) => openRegister(id));
```

The first call with `"m-31"` opens the register. It keeps the **promise**, not only the finished answer. So the heading, which asks a moment later while the book is still open, waits for the same promise. The title from `generateMetadata` shares it too.

## How long it remembers

The memory of `cache` belongs to one request. When the page has been sent, it is gone. That is exactly what is wanted here:

- Within one page, everybody sees the same member, even if the office corrects the name in that very second.
- The next visitor gets a fresh look.
- Two visitors never share anything. With private data that is not a detail but a rule.

A `Map` at the top of the file looks similar and is something quite different. It lives as long as the server, so a corrected name stays wrong until the next restart, and the map grows with every new number. Keeping data **between** requests is a separate subject, with its own tools and its own question: when is it out of date?

## What counts as the same question

`cache` compares the arguments as `Object.is` does. Two equal texts are the same. Two objects made on the spot, `{ id }` and `{ id }`, are not, so a cached function should be called with plain values.

And the function must be wrapped **once**. `cache(async () => openRegister(id))` inside `getMember` wraps a new function at every call, and a new function starts with an empty memory.

## Good to know

- `cache` works in server components and in what they call. In a route handler every call runs.
- `fetch` with the same address and options is already remembered in this way while a page is drawn. `cache` is for everything else: files, databases, a slow calculation.

[[code-tabs]]
