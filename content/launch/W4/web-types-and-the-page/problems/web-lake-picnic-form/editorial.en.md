## The idea

`FormData` holds what a form would send, as pairs of a name and an entry. `get(name)` gives the first entry of that name, and its type tells the whole story: `File | string | null`. A text field gives a text, a file field gives a `File`, and a name that is not there gives `null`.

Two empty things look different here. An **empty text field** is sent, with the text `""`. A **box that is not ticked** is not sent at all, so you get `null`.

## Step by step

**1. See what the starter hides.** A template turns anything into text, `null` too. That is why no error stands at `guest` and `bring`, and why the slip says `Brings 1: null`. The compiler is content, and the page is wrong.

**2. A text, or nothing.**

```ts
const entry = data.get(name);
return typeof entry === "string" ? entry.trim() : "";
```

After the question TypeScript lets you call `trim`.

**3. One box: is there an entry?** `data.get("bus") !== null` is a real `boolean`, and so is `data.has("bus")`.

**4. Several boxes of one name.** `getAll` gives every ticked one, in the order of the form, and an empty array when there is none. Its entries may be files as well, so `filter` with `typeof` leaves a `string[]`.

**5. The guest.** `Slip` wants `null` for nobody. Trim first, and turn `""` into `null` by hand. `has("guest")` would not help: a text field is always there.

## Common mistakes

- **`get` for several boxes.** It gives the first one, without a word about the rest.
- **`!== undefined`.** It builds. But `null` is not `undefined`, so everybody sits on the bus.
- **Asking for `""` before trimming.** Three spaces are not `""`. The slip says `Guest:` and no name.
- **`as string`.** Rename a field in the form and `null.trim()` stops the page, with no error in the editor before.

## The whole solution

[[code-tabs]]
