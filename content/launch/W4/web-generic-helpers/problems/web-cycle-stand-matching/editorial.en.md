## The idea

The starter has one type, `T`, for both sides. At the first call TypeScript fills it with `Token`, then finds a list of cycles where tokens should be, and complains. It is right: these are two kinds of things.

So the function needs two types, one for each side:

```ts
export function pairUp<A, B>(
  lefts: readonly A[],
  rights: readonly B[],
  fits: (left: A, right: B) => boolean,
): Pair<A, B>[]
```

`A` and `B` are filled in on their own. `fits` ties them together: it takes one of each, in this order. A shape can have such types too, so the answer gets a name:

```ts
export interface Pair<A, B> {
  left: A;
  right: B | undefined;
}
```

## Step by step

**1. Keep a list of what is free.** `[...rights]` is a copy, made new in each call. We may take things out of it, and the caller's list stays whole. The objects inside are the same ones, so the page can still find out which cycles were not taken.

**2. Go through the left side with `map`.** One in, one pair out, in the same order. Nobody drops out, not even Joseph.

**3. Take the first that fits.**

```ts
const at = free.findIndex((right) => fits(left, right));
```

If `at` is `-1` there is none, and `right` is `undefined`. If not, `free.splice(at, 1)[0]` takes the cycle out of the free list and gives it to us in one go.

## Common mistakes

- **`rights.find(…)` alone.** Meera and Salma are both sent to `slot A2`, and one of them walks home.
- **`splice` without looking at `at`.** `splice(-1, 1)` takes the last one. Joseph, who has a green token, gets a black cycle.
- **A list of used ones outside the function.** It works once. Choose Tuesday, then Monday again, and every cycle counts as taken.
- **`any` on both sides.** The page is right, but `token.slot` would pass, and so would `right.slot` with no cycle there.

## The whole solution

[[code-tabs]]
