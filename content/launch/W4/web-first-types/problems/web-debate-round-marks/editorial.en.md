## The idea

`number[]` is a promise about every item of a list, not about the list as a whole. One text among the numbers breaks it, and TypeScript puts its finger on that item. The brackets matter as much as the word: `string` is one name, `string[]` is a list of names.

## Step by step

**1. Read the error on the item.** `Type 'string' is not assignable to type 'number'` stands under `"7"`. The type is right and the value is wrong, so change the value:

```ts
export const opening: number[] = [8, 6, 7, 9];
```

Now see where `1479` came from. 8 and 6 made 14. Then `+` met a text and glued: `147`, then `1479`.

**2. Read the error at the call.** `Argument of type 'string[]' is not assignable to parameter of type 'string'` stands in `main.ts`, where a list is handed over. That file is right. The cause is the type in your function:

```ts
export function lineUp(names: string[]): string {
```

**3. Use it as a list.** Now the editor offers what lists have, such as `length` and `join`:

```ts
if (names.length === 0) return "No speakers yet";
return `Speakers: ${names.join(", ")}`;
```

An empty list is a proper `string[]`. No type warns you about it, so the test is yours to write.

## Common mistakes

- **Putting the list straight into the text.** JavaScript turns it into a text by itself, with commas and no spaces.
- **`if (!names)` for the empty case.** An empty list counts as true in JavaScript. Ask for its `length`.
- **Taking the wrong mark out.** The error goes away, and so does Meenal's mark. Correct the item, do not delete it.
- **`any`.** It accepts a list, a text and everything else, so the next stray `"7"` passes in silence.

## The whole solution

[[code-tabs]]
