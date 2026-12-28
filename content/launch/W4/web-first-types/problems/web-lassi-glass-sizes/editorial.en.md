## The idea

`string` allows every text there is, so `"meduim"` is as good as `"medium"`. A union of words allows only the words you list. From then on the compiler reads your spelling, in every file that uses the type.

## Step by step

**1. Write the words.**

```ts
export type Size = "small" | "medium" | "large";
export type Taste = "plain" | "sweet" | "salted";
```

Nothing changes on the page. But three errors appear, one for each slip.

**2. Read "no overlap".** `This comparison appears to be unintentional because the types '"medium" | "large"' and '"meduim"' have no overlap`. In plain words: here `size` can only be medium or large, so it can never equal `"meduim"`. This line never ran, and the price fell through to `0`. The same is true of `"salty"`.

```ts
if (size === "medium") return 45;
```

See that `"small"` is missing from the message. The line above has already returned for it, and TypeScript keeps count.

**3. Read "Did you mean".** `Type '"Large"' is not assignable to type 'Size'. Did you mean '"large"'?` Capital letters count. With `"Large"` the button gave a glass that has no price.

```ts
if (size === "medium") return "large";
```

## Common mistakes

- **Correcting the spelling and leaving `string`.** The page is right today, and the next slip is silent again.
- **Adding `"meduim"` to the type.** The error goes, the wrong word becomes official, and the page still asks `₹0`.
- **Deleting the line with the error.** A medium glass then has no price at all.
- **Starting again after large.** `bigger` has nothing above large, so it gives back the size it got.

## The whole solution

[[code-tabs]]
