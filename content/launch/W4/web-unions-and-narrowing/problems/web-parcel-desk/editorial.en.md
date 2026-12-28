## The idea

`Parcel` is three shapes in one type. Each shape carries the same field, `kind`, with a word that no other shape has. Ask for that word first, and TypeScript knows which shape you hold. Inside that branch it lets you read the fields of that shape, and only those.

## Step by step

**1. Read the error.** `Property 'shelf' does not exist on type 'Collected'` is not noise. It says that for some parcels this line would print `shelf undefined`. The compiler found the bug before the page did.

**2. Branch on `kind`.**

```ts
switch (parcel.kind) {
  case "waiting":
    // here parcel is a Waiting: it has a shelf
    return `${parcel.name}: shelf ${parcel.shelf}`;
```

In the `collected` branch, `parcel.shelf` would be an error again, and `parcel.by` is allowed.

**3. Take care of the field that may be missing.** `by?: string` means a text or `undefined`. A template would happily print the word `undefined`, and no type error warns you. `??` gives another value for that case alone:

```ts
return `${parcel.name}: taken by ${parcel.by ?? "the owner"}`;
```

**4. No `default`.** All three kinds return, so the function always gives a text. If the hostel adds a fourth kind one day, TypeScript points at this function: it could now end without a `return`.

## Common mistakes

- **`if (parcel.shelf)`.** It is false for shelf `0` too. Ask what kind it is, not whether a value looks empty.
- **`as` with every field optional.** The error is gone, and so is the help: a wrong field name in that branch would pass as well.
- **`default` for the last kind.** It works today and hides the fourth kind tomorrow.

## The whole solution

[[code-tabs]]
