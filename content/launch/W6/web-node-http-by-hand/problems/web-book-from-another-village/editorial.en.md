## The idea

Asking another server can end in three ways: **yes, no, and nobody knows**. `fetch` does not sort them for you. It rejects only when no answer comes at all. A `404` or a `500` is an answer like any other to it, and the promise is fulfilled. So we sort the answers ourselves, in one place, and the rest of the program sees only these three words.

## Step by step

**1. The address.** Let `URL` write the title into it:

```js
const address = new URL("/books", village.url);
address.searchParams.set("title", title);
```

In a text glued together by hand, `Rain & Rice` would end at the `&`, and all after a `#` would not be sent at all.

**2. The status before the body.** `404` is a clear "no". Every other status outside 200 to 299 makes `response.ok` false, and then we know nothing about the book. Only after both questions is it worth reading `copies`.

**3. The body can fail too.** `response.json()` rejects when the text is not right JSON. With `await` inside the `try`, the same `catch` hears this and a line that was cut.

**4. All at once.** `map` starts three calls, and `Promise.all` waits for them. Its results stand in the order of `villages`, whoever answers first.

**5. One bad neighbour.** `Promise.all` rejects as soon as one promise does. Ours never do: `ask` turns every failure into `"unknown"`. So two good answers are not lost because of the third.

## Common mistakes

- **`if (!response.ok)` means "not there".** A library whose server is broken then seems to have no such book, and the reader goes home for nothing.
- **Only `try` and `catch`.** A `503` with a JSON body passes through quietly and becomes a found book without copies.
- **`await` inside a loop.** It is right, but the reader waits for the sum of all villages, not for the slowest one.

At work a time limit belongs to every such call, for example `AbortSignal.timeout(2000)` as `signal`.

## The whole solution

[[code-tabs]]
