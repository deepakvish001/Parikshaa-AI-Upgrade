## The idea

A function gets the bundle itself, not a copy. If it sorts that list or sets a rate, everybody who holds the bundle sees the change. `readonly` turns the promise "I only read this" into something the compiler checks.

## Step by step

**1. Read the first error.** In `main.ts`: `Argument of type 'readonly Piece[]' is not assignable to parameter of type 'Piece[]'`. The bundles are lists nobody may change, and `express` does not promise to leave them alone.

**2. Write the promise.** Put `readonly` before the three fields and before the list in all three functions. Now the errors stand at the guilty lines:

- `Cannot assign to 'rate' because it is a read-only property`
- `Property 'sort' does not exist on type 'readonly Piece[]'`

**3. New pieces in `express`.** `map` makes a new list, and the spread makes a new object for each piece:

```ts
return pieces.map((piece) => ({ ...piece, rate: piece.rate + 3 }));
```

**4. A new list in `dearestFirst`.** Copy, then sort the copy. The objects inside may be shared, because nobody changes them.

```ts
return [...pieces].sort((a, b) => b.rate - a.rate);
```

## Common mistakes

- **Copying only the list.** `[...pieces]` is a new list with the same objects in it. Set a rate there and the customer's slip changes too. The `readonly` on the fields guards against exactly this.
- **`Object.assign(piece, …)`.** It writes into the old piece, and the compiler does not notice. `readonly` guards what you write with `=`, not every way to change an object.
- **Sorting upwards, then `reverse()`.** Lungi and Shirt cost the same and change places.
- **Comparing rates as text.** Then `8` comes before `30`.

## The whole solution

[[code-tabs]]
