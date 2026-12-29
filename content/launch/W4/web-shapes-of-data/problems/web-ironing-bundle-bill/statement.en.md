**Repair `bundle.ts` so that nothing in it changes the bundle it is given.** Making the bill now spoils the customer's slip: tick **Back by evening** a few times and watch.

`readonly` lets the compiler watch for you. Before a field it says: read it, never set it. Before a list type it says: no `sort`, no `push`, no new item in this list.

```ts
type Book = { readonly title: string };
function show(books: readonly Book[]): void { … }
```

1. Make every field of `Piece` `readonly`, and let `express`, `dearestFirst` and `total` each take a `readonly Piece[]`.
2. The compiler now shows each line that changes the bundle. Give back new values there.

- `express` gives the same pieces, each rate `3` rupees higher.
- `dearestFirst` puts the highest rate first. Equal rates keep the order in which they came.
- `total` is right already but for its type.

`promise.ts` only checks that your `readonly` words are there. Do not use `any`, `as` or a `@ts-` comment in `bundle.ts`.

**Example.** Mrs Bedi's slip starts with `Shirt × 5 at ₹8` and stays so. Her bill starts with `Cotton saree × 2 at ₹30`, total `₹156`. Back by evening it is `₹198`.
